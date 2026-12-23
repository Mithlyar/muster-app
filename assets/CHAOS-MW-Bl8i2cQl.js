var e=`{
  "schemaVersion": 1,
  "id": "CHAOS-MW",
  "name": "Murderwing",
  "faction": "CHAOS",
  "archetypes": [
    "Recon",
    "Seek And Destroy"
  ],
  "description": "The operatives that comprise Murderwing kill teams are sadistic killers whose various obsessions are reflected in the mutations they possess, the armour they wear and the weapons they bear to battle. Relentless hunters all, they combine their skills to ensure that their chosen prey does not escape their clutches.",
  "composition": "A MURDERWING Killteam is composed of:\\n - 1 MURDERWING CHAOS LORD operative with:\\n \\t- One option from each of the following:\\n \\t\\t- Bolt pistol or plasma pistol*\\n \\t\\t- Lightning claw, power fist or power weapon\\n \\t- Or the following option:\\n \\t\\t- Relic lightning claws\\n - 5 MURDERWING operatives selected from the following list:\\n \\t- CHAMPION with one option from each of the following:\\n \\t\\t- Plasma pistol* or bolt pistol\\n         - Power fist or power weapon\\n \\t- CURSECLAW\\n     - DEPREDATOR\\n     - HUNTMASTER\\n     - RAPTOR with one of the following options:\\n \\t\\t- Bolt pistol; chainsword\\n         - Plasma pistol*; chainsword\\n \\t- SHRIEKER\\n \\t- SKYSEAR with one of the following options:\\n \\t\\t- Flamer; bolt pistol; fists\\n         - Meltagun*; bolt pistol; fists\\n \\t\\t- Plasma gun*; bolt pistol; fists\\n \\t- WARP TALON\\n\\n Other than RAPTOR operatives, your kill team can only include each operative on this list once.\\n\\n *: You cannot select more than two operatives with these weapons combined.",
  "factionRules": [
    {
      "id": "CHAOS-MW-CL-AST",
      "name": "Astartes",
      "text": "During each friendly MURDERWING operative’s activation, it can perform either two Shoot actions or two Fight actions.\\nIf it’s two Shoot actions, a bolt pistol must be selected for at least one of them.\\n\\nEach friendly MURDERWING operative can counteract regardless of its order."
    },
    {
      "id": "CHAOS-MW-CL-BA",
      "name": "Boost Actions",
      "text": "Some actions are known as BOOST actions. These are actions performed during other actions when a BOOST is used. Each operative cannot perform more than one BOOST action per activation/counteraction.\\n\\nMost BOOST actions affect enemy operatives within a friendly MURDERWING operative’s BOOST ZONE. This is the horizontal area between a friendly MURDERWING operative’s current location and the location from which it used BOOST.\\nA marker the same size as the operative’s base can be temporarily placed to help determine this.\\nEnemy operatives with any part of their base underneath Vantage terrain are not within friendly MURDERWING operatives’ BOOST ZONEs."
    },
    {
      "id": "CHAOS-MW-CL-JP",
      "name": "Jump Pack",
      "text": "Whenever a friendly MURDERWING operative is performing the Charge, Fall Back or Reposition action during its activation, at the start of any straight-line increment, as long as no part of its base is underneath Vantage terrain, it can do a BOOST for that increment.\\nIf it does, don’t move it for that increment. Instead, remove it from the killzone and set it back up wholly within x\\" horizontally of its original location.\\nX is a distance of your choice (rounded up to the nearest inch, as per the Reposition action), but it’s added to the total move distance used for that action (in other words, move plus BOOST cannot exceed the action’s move allowance).\\nIf it would BOOST during the Charge action, don’t add the additional 2\\" to its move allowance.\\n\\nThat operative must be set up in a location it can be placed and cannot be set up with any part of its base underneath Vantage terrain.\\nIn addition, unless it’s the Charge action, it cannot be set up within control range of an enemy operative. It can continue moving after a BOOST if it has any move distance remaining and the action allows it.\\n\\nIn a killzone that uses the close quarters rules, e.g. Killzone: Tomb World, the x\\" cannot be measured over or through Wall terrain, and that operative cannot be set up on the other side of an access point – in other words, it cannot BOOST through an open hatchway."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "CHAOS-MW-CL",
      "name": "Chaos Lord",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 15,
      "keywords": [
        "MURDERWING",
        "CHAOS",
        "HERETIC ASTARTES",
        "LEADER",
        "LORD"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "CHAOS-MW-CL-BP",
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
          "id": "CHAOS-MW-CL-PP",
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
          "id": "CHAOS-MW-CL-LC",
          "name": "Lightning Claw",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Lethal 5+",
                "Rending"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-MW-CL-PF",
          "name": "Power Fist",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/7",
              "rules": [
                "Brutal",
                "Shock"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-MW-CL-PW",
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
          "id": "CHAOS-MW-CL-RLC",
          "name": "Relic Lightning Claws",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Ceaseless",
                "Lethal 5+",
                "Rending"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-MW-CL-BOD",
          "name": "Boons Of Damnation",
          "text": "Boons of Damnation are as follows (resolved with a D6 roll, see Paths to Damnation):\\n- When an attack dice inflicts damage of 3 or more on this operative, you can ignore an amount of damage equal to this operative’s Damnation points.\\n- When this operative is fighting or retaliating and you strike with an attack die, you can inflict an amount of additional damage equal to this operative’s Damnation points."
        },
        {
          "id": "CHAOS-MW-CL-PTD",
          "name": "Path To Damnation",
          "text": "This operative starts the battle with 1 Damnation point. Once per action, you can attempt to use one Boon of Damnation when it specifies (see right).\\nIf you do, roll one D6 and compare the result to the number of Damnation points this operative has; if the result is:\\n- Higher: Resolve the rule, then this operative gains 1 Damnation point.\\n- Equal: Do not resolve the rule.\\n- Less: Inflict damage on this operative equal to its number of Damnation points and do not resolve the rule.\\n\\nIf this operative has 6 Damnation points, resolve the rule without rolling. Note that you cannot make an attempt more than once per action, regardless of the D6 result."
        }
      ]
    },
    {
      "id": "CHAOS-MW-CHP",
      "name": "Champion",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "MURDERWING",
        "CHAOS",
        "HERETIC ASTARTES",
        "CHAMPION"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-MW-CHP-BP",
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
          "id": "CHAOS-MW-CHP-PP",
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
          "id": "CHAOS-MW-CHP-PF",
          "name": "Power Fist",
          "type": "melee",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "5/7",
              "rules": [
                "Brutal",
                "Shock"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-MW-CHP-PW",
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
          "id": "CHAOS-MW-CHP-CC",
          "name": "Chaos Champion",
          "text": "**STRATEGIC GAMBIT** Remove your Challenge token from the enemy operative that has it (if any), then select one enemy operative to gain your Challenge token.\\nWhenever this operative is fighting against or retaliating against an enemy operative that has your Challenge token, in the Select Weapons step,\\nyou can select one of the following weapon rules for this operative’s melee weapons to have until the end of the sequence:\\nBalanced, Brutal, Punishing, Severe, Shock."
        },
        {
          "id": "CHAOS-MW-CHP-PTG",
          "name": "Path To Glory",
          "text": "Whenever this operative incapacitates an enemy operative that has your Challenge token, you gain 1CP."
        }
      ],
      "loadouts": [
        {
          "fixed": [],
          "choose": [
            [
              [
                "CHAOS-MW-CHP-PP"
              ],
              [
                "CHAOS-MW-CHP-BP"
              ]
            ],
            [
              [
                "CHAOS-MW-CHP-PF"
              ],
              [
                "CHAOS-MW-CHP-PW"
              ]
            ]
          ]
        }
      ]
    },
    {
      "id": "CHAOS-MW-CC",
      "name": "Curseclaw",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "MURDERWING",
        "CHAOS",
        "HERETIC ASTARTES",
        "CURSECLAW"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-MW-CC-BP",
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
          "id": "CHAOS-MW-CC-MC",
          "name": "Mutated Claws",
          "type": "melee",
          "default": true,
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
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-MW-CC-FA",
          "name": "Frenzied Attack",
          "text": "If this operative is incapacitated during the Fight action, you can strike the enemy operative in that sequence with one of your unresolved successes before this operative is removed from the killzone."
        },
        {
          "id": "CHAOS-MW-CC-SN",
          "name": "Snatch",
          "text": "**BOOST action.**\\nSelect one enemy operative within this operative’s BOOST ZONE. Both players roll one D6 and add their respective operative’s Wounds stat to their result.\\n\\nIf your result is higher, remove that enemy operative from the killzone and set it back up within this operative’s BOOST ZONE or control range.\\nIt must be set up in a location it can be placed and cannot be set up further away from this operative than where it began.\\nIf that enemy operative is set up within this operative’s control range, the Fall Back or Reposition action ends (allowing this operative to end that action within control range of enemy operatives).\\n\\nThis operative cannot perform this action normally. Instead, it performs this action during the Fall Back or Reposition action after setting up from a BOOST.",
          "ap": 1
        }
      ]
    },
    {
      "id": "CHAOS-MW-DEP",
      "name": "Depredator",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "MURDERWING",
        "CHAOS",
        "HERETIC ASTARTES",
        "DEPREDATOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-MW-DEP-BP",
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
          "id": "CHAOS-MW-DEP-GCA",
          "name": "Great Chainaxe",
          "type": "melee",
          "default": true,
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
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-MW-DEP-CB",
          "name": "Carving Blow",
          "text": "Inflict 2D3 damage on each other operative visible to and within 2\\" of this operative in an order of your choice (roll separately for each).\\n\\n This operative cannot perform this action while it has a Conceal order, or during the same activation in which it performed the Slice From Above action (see Bladefin faction equipment), the Clawed Charge action (see Clawed Armour faction equipment), or two Fight actions (and vice versa).",
          "ap": 1
        },
        {
          "id": "CHAOS-MW-DEP-HDM",
          "name": "Horrifying Dismemberment",
          "text": "Whenever this operative incapacitates an enemy operative while fighting or retaliating, select one other enemy operative visible to and within 3\\" of either this operative or the incapacitated enemy operative.\\nSubtract 1 from that enemy operative’s APL stat until the end of its next activation."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-MW-DEP-BP",
            "CHAOS-MW-DEP-GCA"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-MW-HM",
      "name": "Huntmaster",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "MURDERWING",
        "CHAOS",
        "HERETIC ASTARTES",
        "HUNTMASTER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-MW-HM-BP",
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
          "id": "CHAOS-MW-HM-PW",
          "name": "Power Weapon",
          "type": "melee",
          "default": true,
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
          "id": "CHAOS-MW-HM-PP",
          "name": "Pinned Prey",
          "text": "Whenever an enemy operative would perform the Fall Back action while within control range of this operative, if no other enemy operatives are within this operative’s control range, you can use this rule.\\nIf you do, roll two D6, or one D6 if that enemy operative has a higher Wounds stat than this operative. If any result is a 4+, that enemy operative cannot perform that action during that activation/counteraction\\n(no AP are spent on it)."
        },
        {
          "id": "CHAOS-MW-HM-SFA",
          "name": "Strike From Above",
          "text": "**BOOST action.** Inflict 2D3+1 damage on one enemy operative within this operative’s BOOST ZONE.\\n\\nThis operative cannot perform this action normally. Instead, it performs this action during the Fall Back or Reposition action after setting up from a BOOST.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-MW-HM-BP",
            "CHAOS-MW-HM-PW"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-MW-RAP",
      "name": "Raptor",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "MURDERWING",
        "CHAOS",
        "HERETIC ASTARTES",
        "RAPTOR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-MW-RAP-BP",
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
          "id": "CHAOS-MW-RAP-PP",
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
          "id": "CHAOS-MW-RAP-CS",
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
          "id": "CHAOS-MW-RAP-TOF",
          "name": "Thrill Of Flight",
          "text": "Whenever this operative does a BOOST during its activation:\\n- You can remove any changes to its APL stat.\\n- You can ignore any changes to its stats from being injured (including its weapons’ stats) until the end of the activation."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-MW-RAP-BP",
            "CHAOS-MW-RAP-CS"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-MW-RAP-PP",
            "CHAOS-MW-RAP-CS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-MW-SHR",
      "name": "Shrieker",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "MURDERWING",
        "CHAOS",
        "HERETIC ASTARTES",
        "SHRIEKER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-MW-SHR-BP",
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
          "id": "CHAOS-MW-SHR-CS",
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
          "id": "CHAOS-MW-SHR-MVC",
          "name": "Modified Vox-Casters",
          "text": "Whenever an enemy operative is within 3\\" of this operative, your opponent must spend 1 additional AP for that enemy operative to perform the Pick Up Marker and mission actions.\\n\\nWhenever determining control of a marker, treat the total APL stat of enemy operatives that contest it as 1 lower if at least one of those enemy operatives is within 3\\" of this operative. Note this isn’t a change to the APL stat, so any changes are cumulative with this."
        },
        {
          "id": "CHAOS-MW-SHR-SHR",
          "name": "Shriek",
          "text": "Select one enemy operative that’s visible to and within 6\\" of this operative. Alternatively, select one enemy operative within this operative’s BOOST ZONE (at which point this becomes a BOOST action).\\nIf enemy operatives are within control range of this operative, you cannot select an enemy operative that isn’t. Inflict D3 damage on the selected operative and subtract 1 from its APL stat until the end of its next activation.\\n\\nThis operative cannot perform this action while it has a Conceal order. If you’re selecting an enemy operative within this operative’s BOOST ZONE, this operative cannot perform this action normally.\\nInstead, it performs this action during the Fall Back or Reposition action after setting up from a BOOST.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-MW-SHR-BP",
            "CHAOS-MW-SHR-CS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-MW-SS",
      "name": "Skysear",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "MURDERWING",
        "CHAOS",
        "HERETIC ASTARTES",
        "SKYSEAR"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-MW-SS-BP",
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
          "id": "CHAOS-MW-SS-FL",
          "name": "Flamer",
          "type": "ranged",
          "default": false,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "3/3",
              "rules": [
                "Range 8\\"",
                "Saturate",
                "Torrent 2\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-MW-SS-MG",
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
          "id": "CHAOS-MW-SS-PG",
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
          "id": "CHAOS-MW-SS-F",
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
            "CHAOS-MW-SS-FL",
            "CHAOS-MW-SS-BP",
            "CHAOS-MW-SS-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-MW-SS-MG",
            "CHAOS-MW-SS-BP",
            "CHAOS-MW-SS-F"
          ],
          "choose": []
        },
        {
          "fixed": [
            "CHAOS-MW-SS-PG",
            "CHAOS-MW-SS-BP",
            "CHAOS-MW-SS-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-MW-WT",
      "name": "Warp Talon",
      "move": "6\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 14,
      "keywords": [
        "MURDERWING",
        "CHAOS",
        "HERETIC ASTARTES",
        "WARP TALON"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-MW-WT-LC",
          "name": "Lightning Claws",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Ceaseless",
                "Lethal 5+",
                "Rending"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-MW-WT-STV",
          "name": "Slice The Veil",
          "text": "When setting up this operative before the battle, you can set it up in the warp instead: place it to one side instead of in the killzone.\\nIn the first Firefight phase, when this operative is activated, place one of your Warp markers wholly within your territory, then expend this operative.\\n\\nIn the second Firefight phase, when this operative is activated, set it up with an order of your choice in a location it can be placed either wholly within your drop zone, or wholly within your territory contesting your Warp marker.\\nContinue its activation as normal, but during that activation you cannot spend more than 2AP for it and it cannot use more than 4\\" of move distance.\\n\\nWhenever this operative is in the warp, it cannot be the ready friendly MURDERWING operative for the Malicious Narcissism firefight ploy."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-MW-WT-LC"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "CHAOS-MW-PA",
      "name": "Predators Above",
      "text": "Whenever a friendly MURDERWING operative is at least 2\\" higher than the killzone floor, its weapons have the Balanced weapon rule.\\nWhenever a friendly MURDERWING operative does a BOOST, its weapons have the Balanced weapon rule until the end of that activation.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-MW-CTW",
      "name": "Cull The Weak",
      "text": "Whenever a friendly MURDERWING operative is shooting or fighting, its weapons have the Punishing weapon rule if any of the following are true for the operative that friendly operative is shooting or fighting against:\\n- It’s at least 2\\" lower than that friendly operative.\\n- Its APL stat is less than normal.\\n- It was wounded at the start of the activation/counteraction.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-MW-NOH",
      "name": "Nightmare On High",
      "text": "Whenever an operative is shooting a friendly MURDERWING operative that’s at least 2\\" higher than the killzone floor, or that did a BOOST during this turning point, you can re-roll one of your defence dice.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-MW-IF",
      "name": "Instill Fear",
      "text": "Whenever a friendly MURDERWING operative is fighting, Normal Dmg of 3 or more inflicts 1 less damage on it.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-MW-MN",
      "name": "Malicious Narcissism",
      "text": "Use this firefight ploy when it’s your turn to activate with a friendly operative, if only one friendly MURDERWING operative is ready.\\n Until the end of the turning point, whenever you have less ready friendly operatives than your enemy, you can skip your activations (in other words, you can delay that friendly MURDERWING operative’s activation until your opponent has only one ready operative).\\n Note that you cannot counteract until that friendly MURDERWING operative is expended.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-MW-MD",
      "name": "Murderous Descent",
      "text": "Use this firefight ploy when an enemy operative ends the Charge, Dash, Fall Back or Reposition action within 3\\" horizontally and more than 2\\" lower than a friendly MURDERWING operative (or in close quarters, within 2\\" and that enemy operative must be in a different room to where it started that action).\\nInterrupt that enemy operative’s activation/counteraction and immediately perform a free Charge action with that friendly operative.\\nIt must end that action within control range of that enemy operative. If this isn’t possible, the interruption is cancelled and this rule hasn’t been used.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-MW-LFH",
      "name": "Long Forgotten Honour",
      "text": "Use this firefight ploy when a friendly MURDERWING operative is fighting or retaliating, when you resolve a critical success.\\nInstead of striking or blocking, end that sequence (any remaining attack dice are discarded) and immediately perform a free Fall Back action up to 3\\" with that operative (then the Fight action ends).\\nThat operative can do so even if it’s performed an action that prevents it from performing the Fall Back action.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-MW-WOD",
      "name": "Wings Of Darkness",
      "text": "Use this firefight ploy when a friendly MURDERWING operative is performing the Fall Back or Reposition action, when it does a BOOST.\\nThat operative can be set up an additional 3\\" away during that BOOST (adding this to the permitted move distance), but it cannot perform the Shoot, Fight or Carving Blow (see DEPREDATOR operative) action until the next turning point.\\n\\nYou cannot use this ploy during the first turning point.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "CHAOS-MW-BF",
      "name": "Bladefins",
      "text": "Friendly MURDERWING operatives can perform the following unique action:\\n\\n**SLICE FROM ABOVE 1AP**\\n\\nBOOST action. Inflict D3+1 damage on one enemy operative within this operative’s BOOST ZONE.\\n\\nAn operative cannot perform this action normally.\\nInstead it performs this action during the Fall Back or Reposition action after setting up from a BOOST.\\nA DEPREDATOR operative cannot perform this action during the same activation in which it performed the Carving Blow action (or vice versa)."
    },
    {
      "id": "CHAOS-MW-CA",
      "name": "Clawed Armour",
      "text": "Friendly MURDERWING operatives can perform the following unique action:\\n\\n**CLAWED CHARGE 0AP**\\n\\nBOOST action. Inflict 1 damage on one enemy operative within this operative’s control range, then the Charge action ends.\\nAn operative cannot perform this action normally. Instead, it performs this action during the Charge action after setting up from a BOOST."
    },
    {
      "id": "CHAOS-MW-WF",
      "name": "Warp Fuel",
      "text": "Once per turning point, when an enemy operative ends the Fall Back action during its activation, if at least one friendly MURDERWING operative was within its control range at the start of that action, you can use this rule.\\nOne of those friendly operatives can immediately perform a free Reposition or Charge action, but cannot use more than 3\\" of move distance.\\nNote that if the enemy operative doesn’t perform the Fall Back action during its own activation, this has no effect."
    },
    {
      "id": "CHAOS-MW-VC",
      "name": "Vox-Casters",
      "text": "Once per turning point, one friendly MURDERWING operative can perform the following unique action:\\n\\n **VOX-CRY 1AP**\\n\\n Each enemy operative within 2\\" of this operative takes a stun test.\\n For an operative to take a stun test, roll one D6: on a 3+, subtract 1 from its APL stat until the end of its next activation.\\n\\n An operative cannot perform this action while it has a Conceal order."
    }
  ],
  "repeatable": [
    "RAPTOR"
  ],
  "size": 6
}
`;export{e as default};