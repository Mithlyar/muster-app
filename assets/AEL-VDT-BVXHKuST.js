var e=`{
  "schemaVersion": 1,
  "id": "AEL-VDT",
  "name": "Void-Dancer Troupe",
  "faction": "AEL",
  "archetypes": [
    "Infiltration",
    "Recon"
  ],
  "description": "Even amongst the agile Aeldari, the Harlequins of the Void-dancer Troupes display an almost preternatural level of dexterity and skill. Performance and war merge in their actions, precisely directed to shape the fate of their race.",
  "composition": "A VOID-DANCER TROUPE killteam is composed of:\\n\\n- 1 VOID-DANCER TROUPE LEAD PLAYER operative with one option from each of the following:\\n  - Fusion pistol, neuro disruptor or shuriken pistol\\n  - Blade, caress, embrace, kiss or power weapon\\n- 7 VOID-DANCER TROUPE operatives selected from the following list:\\n  - DEATH JESTER\\n  - PLAYER with one option from each of the following:\\n    - Fusion pistol, neuro disruptor or shuriken pistol\\n    - Blade, caress, embrace or kiss\\n  - SHADOWSEER with hallucinogen grenade and one of the following options:\\n    - Neuro disruptor; miststave\\n    - Shuriken pistol; miststave\\n\\nOther than PLAYER operatives, your kill team can only include each operative on this list once. Your kill team can only include up to one fusion pistol and up to one neuro disruptor.",
  "factionRules": [
    {
      "id": "AEL-VDT-LPL-A-HP",
      "name": "Harlequin's Panoply",
      "text": "Whenever an operative is shooting a friendly VOID-DANCER TROUPE operative, and no attack dice are retained as critical successes, worsen the x of the Piercing weapon rule by 1 (if any).\\nNote that Piercing 1 would therefore be ignored.\\nWhenever a friendly VOID-DANCER TROUPE operative is climbing up, you can treat the vertical distance as 2\\" (regardless of how far the operative actually moves vertically).\\nFriendly VOID-DANCER TROUPE operatives can move within control range of enemy operatives (they must still start and end the move following all requirements for that move)."
    },
    {
      "id": "AEL-VDT-LPL-A-SAE",
      "name": "Saedath",
      "text": "As a STRATEGIC GAMBIT in the first turning point, you must select an ALLEGORY (Epic or Melodrama below) for your kill team for the battle, and one friendly VOID-DANCER TROUPE operative to have the PIVOTAL ROLE for the battle.\\nWhenever a friendly operative has the PIVOTAL ROLE, it has the ACCOLADE rule of your ALLEGORY for the battle.\\n\\nAs a STRATEGIC GAMBIT in each subsequent turning point, you can select one friendly VOID-DANCER TROUPE operative to gain the ACCOLADE rule of your ALLEGORY for the battle.\\n\\nOnce per turning point, when a friendly operative that has the PIVOTAL ROLE completes the performance of your ALLEGORY, you can select a friendly VOID-DANCER TROUPE operative to gain the ACCOLADE rule of your ALLEGORY for the battle.\\n\\n**Epic**\\n\\n- Performance:\\nThe operative incapacitates an enemy operative while fighting.\\n- Accolade:\\nWhenever this operative is fighting, its melee weapons have the Balanced weapon rule.\\n\\n**Melodrama**\\n\\n- Performance:\\nThe operative incapacitates an enemy operative while shooting.\\n- Accolade:\\nThe operative’s ranged weapons have the Balanced weapon rule."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "AEL-VDT-LPL",
      "name": "Lead Player",
      "move": "7\\"",
      "apl": 3,
      "save": "4+",
      "wounds": 9,
      "keywords": [
        "VOID-DANCER TROUPE",
        "AELDARI",
        "HARLEQUINS",
        "LEADER",
        "LEAD PLAYER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "AEL-VDT-LPL-FP",
          "name": "Fusion Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/3",
              "rules": [
                "Range 3\\"",
                "Devastating 3",
                "Piercing 2"
              ]
            }
          ]
        },
        {
          "id": "AEL-VDT-LPL-ND",
          "name": "Neuro Disruptor",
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
          "id": "AEL-VDT-LPL-SP",
          "name": "Shuriken Pistol",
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
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-VDT-LPL-B",
          "name": "Blade",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/6",
              "rules": []
            }
          ]
        },
        {
          "id": "AEL-VDT-LPL-C",
          "name": "Caress",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-VDT-LPL-E",
          "name": "Embrace",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Brutal"
              ]
            }
          ]
        },
        {
          "id": "AEL-VDT-LPL-K",
          "name": "Kiss",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/7",
              "rules": []
            }
          ]
        },
        {
          "id": "AEL-VDT-LPL-PW",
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
        }
      ],
      "abilities": [
        {
          "id": "AEL-VDT-LPL-A-LTP",
          "name": "Lead The Performance",
          "text": "Once per battle STRATEGIC GAMBIT. If this operative is in the killzone, change the ALLEGORY you selected for your kill team. Note that the ACCOLADE rule friendly operatives have will also change."
        }
      ],
      "loadouts": [
        {
          "fixed": [],
          "choose": [
            [
              [
                "AEL-VDT-LPL-FP"
              ],
              [
                "AEL-VDT-LPL-ND"
              ],
              [
                "AEL-VDT-LPL-SP"
              ]
            ],
            [
              [
                "AEL-VDT-LPL-B"
              ],
              [
                "AEL-VDT-LPL-C"
              ],
              [
                "AEL-VDT-LPL-E"
              ],
              [
                "AEL-VDT-LPL-K"
              ],
              [
                "AEL-VDT-LPL-PW"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "AEL-VDT-DJS",
      "name": "Death Jester",
      "move": "7\\"",
      "apl": 3,
      "save": "4+",
      "wounds": 9,
      "keywords": [
        "VOID-DANCER TROUPE",
        "AELDARI",
        "HARLEQUINS",
        "DEATH JESTER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "AEL-VDT-DJS-SC",
          "name": "Shrieker Cannon",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Focused",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Rending",
                "Heavy (Reposition only)",
                "*Humbling Cruelty"
              ]
            },
            {
              "name": "Sweeping",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Rending",
                "Heavy (Dash only)",
                "Torrent 2\\"",
                "*Humbling Cruelty"
              ]
            }
          ]
        },
        {
          "id": "AEL-VDT-DJS-SB",
          "name": "Shrieker Blade",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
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
          "id": "AEL-VDT-DJS-A-HC",
          "name": "*Humbling Cruelty",
          "text": "If the target of this weapon isn’t incapacitated but any of your attack dice inflict damage, the target gains one of your Humbling Cruelty tokens (if it doesn’t already have one).\\nWhenever an enemy operative has one of your Humbling Cruelty tokens, worsen the Hit stat of its weapons by 1 and subtract 2\\" from its Move stat.\\nThis isn’t cumulative with being injured. At the end of that enemy operative’s next activation, remove its Humbling Cruelty token."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-VDT-DJS-SC",
            "AEL-VDT-DJS-SB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "AEL-VDT-PLAY",
      "name": "Player",
      "move": "7\\"",
      "apl": 3,
      "save": "4+",
      "wounds": 8,
      "keywords": [
        "VOID-DANCER TROUPE",
        "AELDARI",
        "HARLEQUINS",
        "PLAYER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "AEL-VDT-PLAY-FP",
          "name": "Fusion Pistol",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/3",
              "rules": [
                "Range 3\\"",
                "Devastating 3",
                "Piercing 2"
              ]
            }
          ]
        },
        {
          "id": "AEL-VDT-PLAY-ND",
          "name": "Neuro Disruptor",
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
          "id": "AEL-VDT-PLAY-SP",
          "name": "Shuriken Pistol",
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
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-VDT-PLAY-B",
          "name": "Blade",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/6",
              "rules": []
            }
          ]
        },
        {
          "id": "AEL-VDT-PLAY-C",
          "name": "Caress",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-VDT-PLAY-E",
          "name": "Embrace",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Brutal"
              ]
            }
          ]
        },
        {
          "id": "AEL-VDT-PLAY-K",
          "name": "Kiss",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/7",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "AEL-VDT-PLAY-A-LOTLG",
          "name": "Luck Of The Laughing God",
          "text": "Once per turning point, you can use this rule. If you do, you can use a firefight ploy for 0CP if this is the specified VOID-DANCER TROUPE operative\\n(including Command Re-roll if the attack or defence dice was rolled for this operative). You cannot select the same firefight ploy for this rule more than once per battle."
        }
      ],
      "loadouts": [
        {
          "fixed": [],
          "choose": [
            [
              [
                "AEL-VDT-PLAY-FP"
              ],
              [
                "AEL-VDT-PLAY-ND"
              ],
              [
                "AEL-VDT-PLAY-SP"
              ]
            ],
            [
              [
                "AEL-VDT-PLAY-B"
              ],
              [
                "AEL-VDT-PLAY-C"
              ],
              [
                "AEL-VDT-PLAY-E"
              ],
              [
                "AEL-VDT-PLAY-K"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "AEL-VDT-SDS",
      "name": "Shadowseer",
      "move": "7\\"",
      "apl": 3,
      "save": "4+",
      "wounds": 9,
      "keywords": [
        "VOID-DANCER TROUPE",
        "AELDARI",
        "HARLEQUINS",
        "PSYKER",
        "SHADOWSEER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "AEL-VDT-SDS-HG",
          "name": "Hallucinogen Grenade",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "1/1",
              "rules": [
                "Range 6\\"",
                "Blast 2\\"",
                "Lethal 5+",
                "Seek Light",
                "Silent",
                "Stun"
              ]
            }
          ]
        },
        {
          "id": "AEL-VDT-SDS-ND",
          "name": "Neuro Disruptor",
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
          "id": "AEL-VDT-SDS-SP",
          "name": "Shuriken Pistol",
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
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "AEL-VDT-SDS-MS",
          "name": "Miststave",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/4",
              "rules": [
                "Shock"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "AEL-VDT-SDS-FOG",
          "name": "Fog Of Dreams",
          "text": "**PSYCHIC** Select one ready enemy operative visible to this operative and roll one D6.\\nUntil the end of the turning point, that enemy operative cannot be activated or perform actions until it is the last enemy operative to be activated,\\nor until your opponent has activated a number of enemy operatives after this action equal to the result of the D6 (whichever comes first).\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "AEL-VDT-SDS-MOM",
          "name": "Mirror Of Minds",
          "text": "**PSYCHIC** Select one enemy operative that’s a valid target for and within 8\\" of this operative.\\n Both players roll five D6. Pair your dice with your opponent’s dice based on matching results.\\n For each matching pair, inflict D3 damage on that enemy operative (to a maximum of 8). For example, if you rolled 6, 5, 5, 4, 2, 1 and your opponent rolled 6, 5, 4, 4, 3, 1, you would inflict 4D3 damage on that enemy operative.\\n\\n This operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "AEL-VDT-SDS-HG",
            "AEL-VDT-SDS-ND",
            "AEL-VDT-SDS-MS"
          ],
          "choose": []
        },
        {
          "fixed": [
            "AEL-VDT-SDS-HG",
            "AEL-VDT-SDS-SP",
            "AEL-VDT-SDS-MS"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "AEL-VDT-S-CJ",
      "name": "Cegorach's Jest",
      "text": "Whenever a friendly VOID-DANCER TROUPE operative is fighting or retaliating and your opponent strikes with a normal success, you can roll one D6:\\n\\nif the result is less than the Hit stat of your opponent’s selected weapon, that strike is a block instead (ignore the Brutal weapon rule, if relevant) and you cannot use this rule for the rest of the sequence.",
      "kind": "strategy"
    },
    {
      "id": "AEL-VDT-S-DS",
      "name": "Darting Salvo",
      "text": "Whenever a friendly VOID-DANCER TROUPE operative performs the Reposition action during its activation, it can perform the Shoot action during that action\\n(it must do so in a location it can be placed, and any remaining move distance it had from that Reposition action can be used after it does so).",
      "kind": "strategy"
    },
    {
      "id": "AEL-VDT-S-PB",
      "name": "Prismatic Blur",
      "text": "Whenever an operative is shooting a friendly VOID-DANCER TROUPE operative that performed an action in which it moved during this turning point, you can re-roll one of your defence dice.",
      "kind": "strategy"
    },
    {
      "id": "AEL-VDT-S-RC",
      "name": "Rising Crescendo",
      "text": "Friendly VOID-DANCER TROUPE operatives can perform the Dash action during the same activation in which they performed the Charge action, but not vice versa (i.e. not Dash then Charge).",
      "kind": "strategy"
    },
    {
      "id": "AEL-VDT-T-DF",
      "name": "Domino Field",
      "text": "Use this firefight ploy when an operative is shooting a friendly VOID-DANCER TROUPE operative, during the Resolve Defence Dice step.\\nYou can allocate one of your rolled successful dice to block all of your opponent's attack dice with matching results (e.g. one of your successful defence dice results of 5 can be used to block all successful attack dice results of 5).",
      "kind": "firefight"
    },
    {
      "id": "AEL-VDT-T-ET",
      "name": "Elusive Target",
      "text": "Use this firefight ploy during a friendly VOID-DANCER TROUPE operative’s activation. Until the start of its next activation, while that operative has a Conceal order and is in cover, it cannot be selected as a valid target, taking precedence over all other rules (e.g. Seek, Vantage terrain) except being within 2\\".",
      "kind": "firefight"
    },
    {
      "id": "AEL-VDT-T-ME",
      "name": "Murderous Entrance",
      "text": "Use this firefight ploy when a friendly VOID-DANCER TROUPE operative is fighting during an activation in which it performed the Charge action, after you strike.\\nYou can immediately resolve another of your normal successes as a strike (before your opponent), or a critical success if there are none.",
      "kind": "firefight"
    },
    {
      "id": "AEL-VDT-T-TCF",
      "name": "The Curtain Falls",
      "text": "Use this firefight ploy when a friendly VOID-DANCER TROUPE operative is fighting, after you strike with a critical success, if the enemy operative is not incapacitated.\\n End that sequence (any remaining attack dice are discarded) and immediately perform a free Fall Back action up to 3\\" with that operative (then the Fight action ends).\\n That operative can do so even if it’s performed an action that prevents it from performing the Fall Back action.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "AEL-VDT-WBT",
      "name": "Wraithbone Talisman",
      "text": "Once per turning point, when a friendly VOID-DANCER TROUPE operative is shooting, fighting or retaliating, if you roll two or more fails, you can discard one of them to retain another as a normal success instead."
    },
    {
      "id": "AEL-VDT-STR",
      "name": "Shrieker Toxic Rounds",
      "text": "Once per turning point, when a friendly VOID-DANCER TROUPE operative is performing the Shoot action and you select a shuriken pistol or shrieker cannon (focused), you can use this rule.\\nIf you do, until the end of that action, that weapon has the Devastating 1 weapon rule."
    },
    {
      "id": "AEL-VDT-DM",
      "name": "Death Mask",
      "text": "Keep a Tragedy tally. Whenever a friendly VOID-DANCER TROUPE operative that has an ACCOLADE rule is incapacitated, add 1 to your Tragedy tally. When your Tragedy tally reaches 3, you gain 1CP and stop that tally."
    },
    {
      "id": "AEL-VDT-UM",
      "name": "Understudy's Mask",
      "text": "Once per battle, when you activate a friendly VOID-DANCER TROUPE operative, if the friendly operative that has the PIVOTAL ROLE has been incapacitated, you can use this rule.\\nIf you do, that activated operative has the PIVOTAL ROLE for the battle."
    }
  ],
  "repeatable": [
    "PLAYER"
  ],
  "size": 8
}
`;export{e as default};