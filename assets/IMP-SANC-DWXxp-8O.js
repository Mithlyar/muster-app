var e=`{
  "schemaVersion": 1,
  "id": "IMP-SANC",
  "name": "Sanctifiers",
  "faction": "IMP",
  "archetypes": [
    "Security",
    "Seek And Destroy"
  ],
  "description": "As the Great Gun reloads and its hallowed ammunition is transported across Hive Fissilicus, great processions of pilgrims and preachers accompany these holy relics to their final assembly points. They are far from a peaceful congregation, and any who seek to disrupt the great Day of Firing will find themselves lit by the flames and faith wielded by the Sanctifiers.",
  "composition": "A SANCTIFIER kill team is composed of:\\n\\n- 1 SANCTIFIER CONFESSOR\\n- 1 SANCTIFIER CHERUB\\n- 9 SANCTIFIER operatives selected from the following list:\\n  - CONFLAGRATOR\\n  - DEATH CULT ASSASSIN\\n  - DRILL ABBOT\\n  - MIRACULIST\\n  - MISSIONARY with one of the following options:\\n    - Ministorum flamer; brazier of holy fire\\n    - Ministorum flamer; gun butt; holy relic\\n  - MISSIONARY with one of the following options:\\n    - Meltagun; chainsword; holy relic\\n    - Plasma gun; chainsword; brazier of holy fire\\n  - PERSECUTOR\\n  - PREACHER\\n  - RELIQUANT\\n  - SALVATIONIST\\n\\nOther than PREACHER operatives, your kill team can only include each operative above once.\\n\\nYour kill team can only include up to four PREACHER operatives.\\n\\nYou cannot select an option that includes a brazier of holy fire more than once per battle.",
  "factionRules": [
    {
      "id": "IMP-SANC-CFS-A-MS",
      "name": "Ministorum Sermon",
      "text": "STRATEGIC GAMBIT. Select one friendly SANCTIFIER operative. If a friendly CONFESSOR operative hasn’t been incapacitated, you must select it.\\nUntil you use this STRATEGIC GAMBIT again during the battle, that operative has the ORATOR keyword.\\n\\nWhenever a friendly SANCTIFIER operative is within 3\\" of a friendly ORATOR operative (or 6\\" if the ORATOR is a CONFESSOR), that friendly SANCTIFIER operative is benefitting from the SERMON.\\n\\nWhenever a friendly SANCTIFIER operative is activated within 3\\" of a friendly ORATOR operative (or 6\\" if the ORATOR is a CONFESSOR), that friendly SANCTIFIER operative is benefitting\\nfrom the SERMON until the end of that activation (i.e. even if it then moves more than the distance requirement from the ORATOR operative).\\n\\nWhenever a friendly SANCTIFIER operative is benefitting from the SERMON, Normal and Critical Dmg of 4 or more inflicts 1 less damage on it."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "IMP-SANC-CFS",
      "name": "Sanctifier Confessor",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 10,
      "keywords": [
        "SANCTIFIER",
        "IMPERIUM",
        "ADEPTUS MINISTORUM",
        "LEADER",
        "CONFESSOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-SANC-CFS-MOC",
          "name": "Mace of Censure",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/5",
              "rules": [
                "Brutal",
                "Shock"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-SANC-CFS-A-CD",
          "name": "Commanding Declamation",
          "text": "Whenever an enemy operative would perform an action during an activation or counteraction while visible to and within 6\\" of this operative, you can use this rule.\\nIf you do, roll one D6: if the result is higher than that enemy operative’s APL stat:\\n\\n- It cannot perform that action during that activation/counteraction (the AP spent on it isn’t refunded). If it’s a counteraction, that counteraction ends.\\n- You cannot use this rule again during the battle."
        },
        {
          "id": "IMP-SANC-CFS-A-LTP",
          "name": "Lead The Procession",
          "text": "In each turning point after the first, whenever this operative is an ORATOR and performs the Charge, Fall Back or Reposition action during its activation, you can use this rule before it moves. If you do, determine each other friendly SANCTIFIER operative that’s benefitting from the SERMON and is visible to this operative (or vice versa).\\n After this operative ends that action, each of those friendly SANCTIFIER operatives can immediately perform a free Charge, Fall Back or Reposition action in an order of your choice (choose separately for each), but each cannot move more than or be removed and set up more than 3\\" and must end that move in a location where they are still benefitting from the SERMON.\\n If this operative is incapacitated before this rule is fully resolved, e.g. from the Guard action’s interruption (see close quarters rules, Kill Team Core Book), don’t remove it from the killzone until this rule has been resolved."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SANC-CFS-MOC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SANC-CRB",
      "name": "Sanctifier Cherub",
      "move": "7\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 5,
      "keywords": [
        "SANCTIFIER",
        "IMPERIUM",
        "ADEPTUS MINISTORUM",
        "CHERUB"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-SANC-CRB-INC",
          "name": "Incentiviser",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "1/3",
              "rules": [
                "Shock"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-SANC-CRB-A-CRB",
          "name": "Cherub",
          "text": "- Whenever determining control of an objective marker, treat this operative’s APL stat as 1 lower. Note this isn’t a change to its APL stat, so any changes are cumulative with this.\\n- Whenever this operative has a Conceal order and is in cover, it cannot be selected as a valid target, taking precedence over all other rules (e.g. Vantage terrain).\\n- This operative cannot use any weapons that aren’t on its datacard, or perform unique actions other than Incentivise."
        },
        {
          "id": "IMP-SANC-CRB-A-FLY",
          "name": "Fly",
          "text": "Whenever this operative is performing the Charge, Fall Back or Reposition action, it can FLY. If it does, don’t move it.\\nInstead, remove it from the killzone and set it back up wholly within a distance equal to its Move stat horizontally of its original location (in a killzone that uses the close quarters rules, e.g. Killzone: Gallowdark, this distance cannot be measured over or through Wall terrain).\\nNote that it gains no additional distance when performing the Charge action. It must be set up in a location it can be placed, and unless it’s the Charge action, it cannot be set up within control range of an enemy operative."
        },
        {
          "id": "IMP-SANC-CRB-INC",
          "name": "Incentivise",
          "text": "SUPPORT. Select one other friendly SANCTIFIER operative (excluding CONFESSOR, DEATH CULT ASSASSIN, MIRACULIST and ORATOR) visible to and within 2\\" of this operative.\\nUntil the end of that operative’s next activation, add 1 to its APL stat.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SANC-CRB-INC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SANC-CFG",
      "name": "Sanctifier Conflagrator",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "SANCTIFIER",
        "IMPERIUM",
        "ADEPTUS MINISTORUM",
        "CONFLAGRATOR"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-SANC-CFG-THF",
          "name": "Twin Hand Flamers",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Focused",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 6\\"",
                "Saturate",
                "Torrent 2\\"",
                "*Blaze"
              ]
            },
            {
              "name": "Twin Torrent",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 6\\"",
                "Saturate",
                "Torrent 0\\"",
                "*Twin Torrent",
                "*Blaze"
              ]
            }
          ]
        },
        {
          "id": "IMP-SANC-CFG-GB",
          "name": "Gun Butts",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "2/3",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-SANC-CFG-A-BLZ",
          "name": "*Blaze",
          "text": "If you inflict damage with any critical successes, the operative this weapon is being used against gains one of your Blaze tokens (if it doesn’t already have one).\\n Whenever an operative that has one of your Blaze tokens is activated, inflict D3 damage on it. Then that operative’s controlling player selects one of the following:\\n\\n - Roll one D6: on a 3+, remove that token.\\n - Subtract 1 from the operative’s APL stat until the end of that activation to remove that token."
        },
        {
          "id": "IMP-SANC-CFG-A-TT",
          "name": "*Twin Torrent",
          "text": "Select up to two valid targets. Shoot with this weapon against both of them in an order of your choice (roll each sequence separately). Torrent 0\\" means you cannot select secondary targets, but this weapon still has the Torrent weapon rule for all other rules purposes, e.g. the Condensed Stronghold rule (see Killzone: Volkus, Kill Team Core Book)."
        },
        {
          "id": "IMP-SANC-CFG-A-SR",
          "name": "Sanctification Rack",
          "text": "This operative can perform the Sanctification Orb action (see faction equipment). Doing so in this manner doesn’t count towards the once per turning point limit (i.e. if you also select that equipment for other operatives)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SANC-CFG-THF",
            "IMP-SANC-CFG-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SANC-ASS",
      "name": "Sanctifier Cult Assassin",
      "move": "6\\"",
      "apl": 3,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "SANCTIFIER",
        "IMPERIUM",
        "ADEPTUS MINISTORUM",
        "DEATH CULT ASSASSIN"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-SANC-ASS-TK",
          "name": "Throwing Knives",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "2/5",
              "rules": [
                "Range 6\\"",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "IMP-SANC-ASS-RB",
          "name": "Ritual Blades",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "4/6",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-SANC-ASS-A-BS",
          "name": "Bladed Stance",
          "text": "Whenever this operative is fighting or retaliating, you can resolve one of your successes before the normal order. If you do, that success must be used to block."
        },
        {
          "id": "IMP-SANC-ASS-TA",
          "name": "Trained Assassin",
          "text": "Change this operative’s order.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SANC-ASS-TK",
            "IMP-SANC-ASS-RB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SANC-ABB",
      "name": "Sanctifier Drill Abbot",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "SANCTIFIER",
        "IMPERIUM",
        "ADEPTUS MINISTORUM",
        "DRILL ABBOT"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-SANC-ABB-GH",
          "name": "Great Hammer",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/4",
              "rules": [
                "Brutal",
                "Shock"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-SANC-ABB-A-NS",
          "name": "Null Skull",
          "text": "Whenever an enemy operative is within 4\\" of this operative, that enemy operative’s APL stat cannot be added to (remove all positive APL stat changes it has). If an enemy operative that’s more than 4\\" from this operative has a positive APL stat change and your opponent spends its final AP to move that operative within 4\\" of this operative, this can cause your opponent to have spent more AP than its APL stat – this is permitted in this situation."
        },
        {
          "id": "IMP-SANC-ABB-A-SPD",
          "name": "Schola Progenium Disciplinarian",
          "text": "Whenever a friendly SANCTIFIER operative is within 6\\" of this operative, you can ignore any changes to that operative’s stats from being injured (including its weapons’ stats)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SANC-ABB-GH"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SANC-PER",
      "name": "Sanctifier Persecutor",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "SANCTIFIER",
        "IMPERIUM",
        "ADEPTUS MINISTORUM",
        "PERSECUTOR"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-SANC-PER-HF",
          "name": "Hand Flamer",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/3",
              "rules": [
                "Range 6\\"",
                "Saturate",
                "Torrent 1\\"",
                "*Blaze"
              ]
            }
          ]
        },
        {
          "id": "IMP-SANC-PER-EV",
          "name": "Eviscerator",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "5/6",
              "rules": [
                "Brutal"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-SANC-PER-A-BLZ",
          "name": "*Blaze",
          "text": "If you inflict damage with any critical successes, the operative this weapon is being used against gains one of your Blaze tokens (if it doesn’t already have one).\\n Whenever an operative that has one of your Blaze tokens is activated, inflict D3 damage on it. Then that operative’s controlling player selects one of the following:\\n\\n - Roll one D6: on a 3+, remove that token.\\n - Subtract 1 from the operative’s APL stat until the end of that activation to remove that token."
        },
        {
          "id": "IMP-SANC-PER-A-FR",
          "name": "Fanatical Retribution",
          "text": "If this operative is incapacitated during the Fight action, you can strike the enemy operative in that sequence with one of your unresolved successes before this operative is removed from the killzone."
        },
        {
          "id": "IMP-SANC-PER-A-MC",
          "name": "Merciless Castigation",
          "text": "The first time this operative performs the Fight action during each of its activations, if neither it nor the enemy operative in that sequence is incapacitated, this operative can immediately perform a free Fight action afterwards, but you cannot select any other enemy operative to fight against during that action (and only if it’s still valid to fight against).\\nThis takes precedence over action restrictions."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SANC-PER-HF",
            "IMP-SANC-PER-EV"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SANC-MIR",
      "name": "Sanctifier Miraculist",
      "move": "6\\"",
      "apl": 2,
      "save": "4+",
      "wounds": 7,
      "keywords": [
        "SANCTIFIER",
        "IMPERIUM",
        "ADEPTUS MINISTORUM",
        "MIRACULIST"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-SANC-MIR-HL",
          "name": "Holy Light",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "4/3",
              "rules": [
                "Range 8\\"",
                "Devastating 3",
                "Limited 1",
                "Piercing 1",
                "Saturate",
                "*Blaze"
              ]
            }
          ]
        },
        {
          "id": "IMP-SANC-MIR-WIF",
          "name": "Wreath In Fire",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "4/4",
              "rules": [
                "Blast 1\\"",
                "Limited 1",
                "*Wreathed",
                "*Blaze"
              ]
            }
          ]
        },
        {
          "id": "IMP-SANC-MIR-BH",
          "name": "Burning Hands",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "1",
              "hit": "2+",
              "dmg": "7/8",
              "rules": [
                "Brutal",
                "Limited 1",
                "*Blaze"
              ]
            }
          ]
        },
        {
          "id": "IMP-SANC-MIR-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "1",
              "hit": "5+",
              "dmg": "1/2",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-SANC-MIR-A-BLZ",
          "name": "*Blaze",
          "text": "If you inflict damage with any critical successes, the operative this weapon is being used against gains one of your Blaze tokens (if it doesn’t already have one).\\n Whenever an operative that has one of your Blaze tokens is activated, inflict D3 damage on it. Then that operative’s controlling player selects one of the following:\\n\\n - Roll one D6: on a 3+, remove that token.\\n - Subtract 1 from the operative’s APL stat until the end of that activation to remove that token."
        },
        {
          "id": "IMP-SANC-MIR-A-WR",
          "name": "*Wreathed",
          "text": "This operative can perform the Shoot action with this weapon while within control range of an enemy operative.\\nDon’t select a valid target. Instead, this operative is always the primary target, but only shoot against secondary targets and they cannot be in cover or obscured (in other words, determine Blast from this operative, but this operative isn’t affected)."
        },
        {
          "id": "IMP-SANC-MIR-A-MIR",
          "name": "Miracle",
          "text": "The first time this operative would be incapacitated during the battle, it’s not incapacitated, has 1 wound remaining and cannot be incapacitated for the remainder of the action.\\nAll remaining attack dice are discarded (including yours if this operative is fighting or retaliating), then this operative can immediately perform a free Dash or Fall Back action (for the latter, it cannot move more than 3\\"), even if it’s performed an action that prevents it from performing those actions."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SANC-MIR-HL",
            "IMP-SANC-MIR-WIF",
            "IMP-SANC-MIR-BH",
            "IMP-SANC-MIR-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SANC-MIS",
      "name": "Sanctifier Missionary",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "SANCTIFIER",
        "IMPERIUM",
        "ADEPTUS MINISTORUM",
        "MISSIONARY"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-SANC-MIS-BOHFR",
          "name": "Brazier Of Holy Fire",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "4/4",
              "rules": [
                "Range 4\\"",
                "Saturate",
                "Torrent 1\\"",
                "*Blaze"
              ]
            }
          ]
        },
        {
          "id": "IMP-SANC-MIS-MG",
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
          "id": "IMP-SANC-MIS-MF",
          "name": "Ministorum Flamer",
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
                "Torrent 2\\"",
                "*Blaze"
              ]
            }
          ]
        },
        {
          "id": "IMP-SANC-MIS-PG",
          "name": "Plasma Gun",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "Standard",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/6",
              "rules": [
                "Piercing 1"
              ]
            },
            {
              "name": "Supercharge",
              "atk": "4",
              "hit": "4+",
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
          "id": "IMP-SANC-MIS-BOHFM",
          "name": "Brazier Of Holy Fire",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/4",
              "rules": [
                "Shock",
                "*Blaze"
              ]
            }
          ]
        },
        {
          "id": "IMP-SANC-MIS-CS",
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
          "id": "IMP-SANC-MIS-GB",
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
        }
      ],
      "abilities": [
        {
          "id": "IMP-SANC-MIS-A-BLZ",
          "name": "*Blaze",
          "text": "If you inflict damage with any critical successes, the operative this weapon is being used against gains one of your Blaze tokens (if it doesn’t already have one).\\n Whenever an operative that has one of your Blaze tokens is activated, inflict D3 damage on it. Then that operative’s controlling player selects one of the following:\\n\\n - Roll one D6: on a 3+, remove that token.\\n - Subtract 1 from the operative’s APL stat until the end of that activation to remove that token."
        },
        {
          "id": "IMP-SANC-MIS-A-HR",
          "name": "Holy Relic",
          "text": "If this operative has a holy relic, it’s always benefitting from the SERMON"
        },
        {
          "id": "IMP-SANC-MIS-A-STWOTGE",
          "name": "Spread The Word Of The God-Emperor",
          "text": "Whenever this operative is more than 6\\" from other friendly operatives, its weapons have the Severe weapon rule."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SANC-MIS-MF",
            "IMP-SANC-MIS-BOHFR",
            "IMP-SANC-MIS-BOHFM"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-SANC-MIS-MF",
            "IMP-SANC-MIS-GB"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-SANC-MIS-MG",
            "IMP-SANC-MIS-CS"
          ],
          "choose": []
        },
        {
          "fixed": [
            "IMP-SANC-MIS-PG",
            "IMP-SANC-MIS-CS",
            "IMP-SANC-MIS-BOHFR",
            "IMP-SANC-MIS-BOHFM"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SANC-PRC",
      "name": "Sanctifier Preacher",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "SANCTIFIER",
        "IMPERIUM",
        "ADEPTUS MINISTORUM",
        "PREACHER"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-SANC-PRC-HF",
          "name": "Hand Flamer",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 6\\"",
                "Saturate",
                "Torrent 1\\"",
                "*Blaze"
              ]
            }
          ]
        },
        {
          "id": "IMP-SANC-PRC-CS",
          "name": "Chainsword",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "4/5",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-SANC-PRC-A-BLZ",
          "name": "*Blaze",
          "text": "If you inflict damage with any critical successes, the operative this weapon is being used against gains one of your Blaze tokens (if it doesn’t already have one).\\n Whenever an operative that has one of your Blaze tokens is activated, inflict D3 damage on it. Then that operative’s controlling player selects one of the following:\\n\\n - Roll one D6: on a 3+, remove that token.\\n - Subtract 1 from the operative’s APL stat until the end of that activation to remove that token."
        },
        {
          "id": "IMP-SANC-PRC-A-DTF",
          "name": "Defend The Faith",
          "text": "Whenever this operative controls an objective marker, it’s benefitting from the SERMON."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SANC-PRC-HF",
            "IMP-SANC-PRC-CS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SANC-REL",
      "name": "Sanctifier Reliquant",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "SANCTIFIER",
        "IMPERIUM",
        "ADEPTUS MINISTORUM",
        "RELIQUANT"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-SANC-REL-HF",
          "name": "Hand Flamer",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 6\\"",
                "Saturate",
                "Torrent 1\\"",
                "*Blaze"
              ]
            }
          ]
        },
        {
          "id": "IMP-SANC-REL-GB",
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
          "id": "IMP-SANC-REL-A-BLZ",
          "name": "*Blaze",
          "text": "If you inflict damage with any critical successes, the operative this weapon is being used against gains one of your Blaze tokens (if it doesn’t already have one).\\n Whenever an operative that has one of your Blaze tokens is activated, inflict D3 damage on it. Then that operative’s controlling player selects one of the following:\\n\\n - Roll one D6: on a 3+, remove that token.\\n - Subtract 1 from the operative’s APL stat until the end of that activation to remove that token."
        },
        {
          "id": "IMP-SANC-REL-A-CI",
          "name": "Cult Icon",
          "text": "Whenever determining control of a marker within 4\\" of this operative, treat the total APL stat of friendly SANCTIFIER operatives that contest it as 1 higher if at least one friendly SANCTIFIER operative contests that marker.\\n Note this isn’t a change to the APL stat, so any changes are cumulative with this."
        },
        {
          "id": "IMP-SANC-REL-A-ICD",
          "name": "Imperial Cult Devotion",
          "text": "Once per turning point, when a ready friendly SANCTIFIER operative is incapacitated while visible to and within 6\\" of this operative, you can use this rule.\\n If you do, before that operative is removed from the killzone, it can perform one free action (excluding Fight), and you can change its order to do so.\\n It’s then removed from the killzone as normal."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SANC-REL-HF",
            "IMP-SANC-REL-GB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-SANC-SAL",
      "name": "Sanctifier Salvationist",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "SANCTIFIER",
        "IMPERIUM",
        "ADEPTUS MINISTORUM",
        "SALVATIONIST"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "IMP-SANC-SAL-SS",
          "name": "Soulstave",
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
          "id": "IMP-SANC-SAL-A-CF",
          "name": "Conversion Field",
          "text": "Whenever an operative more than 6\\" from this operative is shooting a friendly SANCTIFIER operative within 6\\" of this operative, improve that friendly operative's Save stat by 1."
        },
        {
          "id": "IMP-SANC-SAL-MED",
          "name": "Medikit",
          "text": "Select one friendly SANCTIFIER operative within this operative’s control range to regain up to 2D3 lost wounds.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-SANC-SAL-SS"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "IMP-SANC-S-FB",
      "name": "Fervent Brawl",
      "text": "Whenever a friendly SANCTIFIER operative that’s benefitting from the SERMON is fighting or retaliating, its melee weapons have the Ceaseless weapon rule.",
      "kind": "strategy"
    },
    {
      "id": "IMP-SANC-S-RTF",
      "name": "Rally The Flock",
      "text": "Each friendly SANCTIFIER operative (excluding ORATOR) that’s benefitting from the SERMON can immediately perform a free Dash or Fall Back action in an order of your choice (choose separately for each and, for the latter, it cannot move more than 3\\").\\n Each that does so must end that move closer and visible to (or vice versa) a friendly ORATOR operative. You cannot use this ploy during the first turning point.",
      "kind": "strategy"
    },
    {
      "id": "IMP-SANC-S-TEP",
      "name": "The Emperor Protects",
      "text": "Whenever an operative is shooting a friendly SANCTIFIER operative that’s benefitting from the SERMON, you can re-roll any of your defence dice results of one result (e.g. results of 2).",
      "kind": "strategy"
    },
    {
      "id": "IMP-SANC-S-ZB",
      "name": "Zealous Persecution",
      "text": "Whenever a friendly SANCTIFIER operative is fighting during an activation in which it performed the Charge action, its melee weapons have the Lethal 5+ weapon rule.",
      "kind": "strategy"
    },
    {
      "id": "IMP-SANC-T-AE",
      "name": "Ardent Eradication",
      "text": "Use this firefight ploy after rolling your attack dice for a friendly SANCTIFIER operative, if it’s shooting against or fighting against an enemy operative that’s within 3\\" of a friendly ORATOR operative (or 6\\" if the ORATOR is a CONFESSOR).\\nYou can re-roll any of your attack dice.",
      "kind": "firefight"
    },
    {
      "id": "IMP-SANC-T-RF",
      "name": "Redeemed Through Fire",
      "text": "Use this firefight ploy when a friendly SANCTIFIER operative that has a weapon with the Blaze weapon rule is incapacitated, before it’s removed from the killzone.\\nEach enemy operative visible to and within 2\\" of it gains one of your Blaze tokens (if it doesn’t already have one).",
      "kind": "firefight"
    },
    {
      "id": "IMP-SANC-T-ROS",
      "name": "Rosarius",
      "text": "Use this firefight ploy when an attack dice inflicts Normal Dmg on a friendly SANCTIFIER operative. Ignore that inflicted damage.",
      "kind": "firefight"
    },
    {
      "id": "IMP-SANC-T-UWD",
      "name": "Unwavering Devotion",
      "text": "Use this firefight ploy when a friendly SANCTIFIER ORATOR or SANCTIFIER MIRACULIST operative is selected as the valid target of a Shoot action or to fight against during the Fight action.\\nSelect one other friendly SANCTIFIER operative (excluding CONFESSOR, MIRACULIST and ORATOR) visible to and within 3\\" of that first friendly operative to become the valid target or to be fought against (as appropriate)\\ninstead (even if it wouldn’t normally be valid for this).\\nIf it’s the Fight action, treat that other operative as being within the fighting operative’s control range for the duration of that action.\\nIf it’s the Shoot action, that other operative is only in cover or obscured if the original target was.\\n\\nThis ploy has no effect if it’s the Shoot action and the ranged weapon has the Blast or Torrent weapon rule.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "IMP-SANC-SO",
      "name": "Sanctification Orbs",
      "text": "Once per turning point, one friendly SANCTIFIER operative (excluding CHERUB, DEATH CULT ASSASSIN and MIRACULIST) can perform the following unique action:\\n\\n**SANCTIFICATION ORB (1AP):**\\n\\n- Select one enemy operative visible to and within 6\\" of this operative. That operative and each other enemy operative within 1\\" of it takes a doused test.\\nFor an operative to take a doused test, roll one D6: on a 3+, it gains one of your Doused tokens.\\n- Whenever a friendly SANCTIFIER operative is shooting against an operative that has one of your Doused tokens with a weapon that has the Blaze weapon rule, that weapon also has the Seek weapon rule.\\n- After a friendly SANCTIFIER operative uses a weapon that has the Blaze weapon rule against an enemy operative that has one of your Doused tokens, remove that token (even if the Seek weapon rule wasn’t used).\\n\\n- This operative cannot perform this action while within control range of an enemy operative."
    },
    {
      "id": "IMP-SANC-PS",
      "name": "Purity Seals",
      "text": "Once per turning point, when a friendly SANCTIFIER operative is shooting or fighting, if you roll two or more fails, you can discard one of them to retain another as a normal success instead."
    },
    {
      "id": "IMP-SANC-ET",
      "name": "Ecclesiarchy Texts",
      "text": "In the Ready step of each Strategy phase, roll 3D6: if the result is less than the remaining wounds of a friendly ORATOR operative, you gain 1CP.\\n Note that this is done before the Gambit step, so if there isn’t a valid ORATOR operative, you cannot use this rule during that turning point (e.g. during the first turning point)."
    },
    {
      "id": "IMP-SANC-ICS",
      "name": "Imperial Cult Symbols",
      "text": "Once per turning point, when an operative is shooting a friendly SANCTIFIER operative that’s benefitting from the SERMON, when you collect your defence dice, you can use this rule.\\nIf you do, change one of the attacker’s retained critical successes to a normal success (any weapon rules they’ve already resolved aren’t affected, e.g. Piercing Crits)."
    }
  ],
  "repeatable": [
    "PREACHER"
  ],
  "size": 11
}
`;export{e as default};