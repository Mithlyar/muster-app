var e=`{
  "schemaVersion": 1,
  "id": "TYR-RAV",
  "name": "Raveners",
  "faction": "TYR",
  "archetypes": [
    "Seek And Destroy",
    "Infiltration"
  ],
  "description": "Ravener kill teams are hyperadapted to such an extent that they are able to overcome all manner of a prey species’ defences. Driven by alien synaptic imperatives, Raveners burrow with horrific speed to strike at prey from vulnerable angles, before using razor-sharp talons, chitinous claws and virulent biotoxins to enact the Hive Mind’s will.",
  "composition": "A RAVENERS KillTeam  is composed of:\\n\\n- 1 RAVENER PRIME\\n- 4 RAVENER operatives selected from the following list:\\n  - FELLTALON\\n  - TREMORSCYTHE\\n  - VENOMSPITTER\\n  - WARRIOR\\n  - WRECKER\\n\\nOther than WARRIOR operatives, your KillTeam can only include each operative on this list once.",
  "factionRules": [],
  "options": [],
  "operatives": [
    {
      "id": "TYR-RAV-PRM",
      "name": "Ravener Prime",
      "move": "7\\"",
      "apl": 3,
      "save": "5+",
      "wounds": 21,
      "keywords": [
        "RAVENER",
        "GREAT DEVOURER",
        "TYRANID",
        "LEADER",
        "PRIME"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "TYR-RAV-PRM-TB",
          "name": "Tail Blade",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 3\\"",
                "Rending",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "TYR-RAV-PRM-STRC",
          "name": "Scything Talons & Rending Claws",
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
          "id": "TYR-RAV-PRM-BUR",
          "name": "Burrow",
          "text": "When setting up a RAVENER kill team before the battle, your first two operatives must be set up as normal.\\nEach other friendly RAVENER operative thereafter can be set up underground: place it to one side instead of in the killzone.\\n\\nIn the Firefight phase, friendly RAVENER operatives set up underground are activated and can counteract as normal. Whenever a friendly RAVENER operative is underground, it cannot perform any actions other than Burrow.\\nAt the end of the battle, each friendly RAVENER operative that’s underground is incapacitated.\\n\\nFriendly RAVENER operatives can perform the following action:\\n\\n**BURROW (1 AP)**:\\n\\nIf this operative is underground, set it up on your TUNNEL in a location it can be placed (it’s no longer underground, and it can be set up within control range of enemy operatives).\\nUntil the end of the activation/counteraction, subtract 2\\" from its Move stat.\\nAlternatively, instead of resolving the above effect, if this operative is in the killzone and on your TUNNEL, remove it from the killzone: it’s now underground.\\nAn operative cannot perform this action while carrying a marker, or if it isn’t either underground or on your TUNNEL.",
          "ap": 1
        },
        {
          "id": "TYR-RAV-PRM-A-NPC",
          "name": "Neuropredatory Crest",
          "text": "Whenever determining control of a marker, treat the total APL stat of enemy operatives that contest it as 1 lower if at least one of those enemy operatives is within 3\\" of this operative.\\nNote this isn’t a change to the APL stat, so any changes are cumulative with this. Whenever an enemy operative is within 3\\" of this operative:\\n\\n- Your opponent must spend 1 additional AP for that enemy operative to perform the Pick Up Marker and mission actions.\\n- Your opponent cannot re-roll their attack or defence dice for that operative."
        },
        {
          "id": "TYR-RAV-PRM-A-PIN",
          "name": "Predatory Instincts",
          "text": "During each friendly RAVENER operative’s activation, it can perform two Fight actions.\\n\\nEach friendly RAVENER operative can counteract regardless of its order. Whenever it does:\\n\\n- You can change its order first, or change its order instead of performing an action (for the latter, still treat it as having counteracted this turning point).\\n- During that counteraction, if it doesn’t perform a mission action it can perform a free Burrow action."
        },
        {
          "id": "TYR-RAV-PRM-A-SL",
          "name": "Synaptic Link",
          "text": "STRATEGIC GAMBIT if this operative is not incapacitated.\\n\\nRoll one D6 and compare the result to the number of the current turning point; if the result is:\\n\\n- Twice as high or higher: you gain 1CP.\\n- Less: inflict damage on this operative equal to the result.\\n- Any other result, nothing happens."
        },
        {
          "id": "TYR-RAV-PRM-A-TUN",
          "name": "Tunnel",
          "text": "At the end of the Set Up Operatives step, place your Tunnel marker numbered \`0\` on the killzone floor, wholly within your drop zone and touching your killzone edge.\\nAs a STRATEGIC GAMBIT in the first four turning points, you can place your next numbered Tunnel marker on the killzone\\nfloor wholly within 5\\" of your preceding Tunnel marker.\\nThis means that, as the battle progresses, you can have a series of sequentially numbered Tunnel markers (0, 1, 2, 3 and 4).\\nOnce you have placed five Tunnel markers, don’t place any more (i.e. if your battle lasts more than four turning points).\\n\\nYour Tunnel markers and the area between your sequentially numbered markers (i.e. between 0 and 1, 1 and 2, etc.), create your TUNNEL.\\n\\nIn a killzone that uses the hazardous areas rules (e.g. Killzone: Bheta Decima), for the purposes of the Restricted Movement rule, parts of a Tunnel marker that are touching a hazardous area are treated as a hazardous area.\\nIn a killzone that uses the close quarters rules (e.g. Killzone: Tomb World), your TUNNEL and the distance between your Tunnel markers can be measured through Wall terrain."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TYR-RAV-PRM-TB",
            "TYR-RAV-PRM-STRC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TYR-RAV-FTL",
      "name": "Ravener Felltalon",
      "move": "7\\"",
      "apl": 3,
      "save": "5+",
      "wounds": 20,
      "keywords": [
        "RAVENER",
        "GREAT DEVOURER",
        "TYRANID",
        "FELLTALON"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "TYR-RAV-FTL-PT",
          "name": "Pincer Tail",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 3\\"",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "TYR-RAV-FTL-TG",
          "name": "Toxic Glands",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 6\\"",
                "Silent",
                "*Poison"
              ]
            }
          ]
        },
        {
          "id": "TYR-RAV-FTL-TS",
          "name": "Toxic Scythes",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Lethal 5+",
                "Shock",
                "*Poison"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TYR-RAV-FTL-A-PSN",
          "name": "*Poison",
          "text": "In the Resolve Attack Dice step, if you inflict damage with any critical successes, the operative this weapon is being used against gains one of your Poison tokens (if it doesn’t already have one).\\nWhenever an operative that has one of your Poison tokens is activated, inflict D3 damage on it."
        },
        {
          "id": "TYR-RAV-FTL-BUR",
          "name": "Burrow",
          "text": "When setting up a RAVENER kill team before the battle, your first two operatives must be set up as normal.\\nEach other friendly RAVENER operative thereafter can be set up underground: place it to one side instead of in the killzone.\\n\\nIn the Firefight phase, friendly RAVENER operatives set up underground are activated and can counteract as normal. Whenever a friendly RAVENER operative is underground, it cannot perform any actions other than Burrow.\\nAt the end of the battle, each friendly RAVENER operative that’s underground is incapacitated.\\n\\nFriendly RAVENER operatives can perform the following action:\\n\\n**BURROW (1 AP)**:\\n\\nIf this operative is underground, set it up on your TUNNEL in a location it can be placed (it’s no longer underground, and it can be set up within control range of enemy operatives).\\nUntil the end of the activation/counteraction, subtract 2\\" from its Move stat.\\nAlternatively, instead of resolving the above effect, if this operative is in the killzone and on your TUNNEL, remove it from the killzone: it’s now underground.\\nAn operative cannot perform this action while carrying a marker, or if it isn’t either underground or on your TUNNEL.",
          "ap": 1
        },
        {
          "id": "TYR-RAV-FTL-A-PIN",
          "name": "Predatory Instincts",
          "text": "During each friendly RAVENER operative’s activation, it can perform two Fight actions.\\n\\nEach friendly RAVENER operative can counteract regardless of its order. Whenever it does:\\n\\n- You can change its order first, or change its order instead of performing an action (for the latter, still treat it as having counteracted this turning point).\\n- During that counteraction, if it doesn’t perform a mission action it can perform a free Burrow action."
        },
        {
          "id": "TYR-RAV-FTL-TL",
          "name": "Toxic Lunge",
          "text": "- Select one enemy operative within 2\\" of this operative. Alternatively, if this operative is underground, select one enemy operative on your TUNNEL. Inflict D3+2 damage on that enemy operative and it gains one of your Poison tokens (if it doesn’t already have one).\\n- This operative can perform this action while underground (this takes precedence over the normal Burrow rules).",
          "ap": 1
        },
        {
          "id": "TYR-RAV-FTL-A-TUN",
          "name": "Tunnel",
          "text": "At the end of the Set Up Operatives step, place your Tunnel marker numbered \`0\` on the killzone floor, wholly within your drop zone and touching your killzone edge.\\nAs a STRATEGIC GAMBIT in the first four turning points, you can place your next numbered Tunnel marker on the killzone\\nfloor wholly within 5\\" of your preceding Tunnel marker.\\nThis means that, as the battle progresses, you can have a series of sequentially numbered Tunnel markers (0, 1, 2, 3 and 4).\\nOnce you have placed five Tunnel markers, don’t place any more (i.e. if your battle lasts more than four turning points).\\n\\nYour Tunnel markers and the area between your sequentially numbered markers (i.e. between 0 and 1, 1 and 2, etc.), create your TUNNEL.\\n\\nIn a killzone that uses the hazardous areas rules (e.g. Killzone: Bheta Decima), for the purposes of the Restricted Movement rule, parts of a Tunnel marker that are touching a hazardous area are treated as a hazardous area.\\nIn a killzone that uses the close quarters rules (e.g. Killzone: Tomb World), your TUNNEL and the distance between your Tunnel markers can be measured through Wall terrain."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TYR-RAV-FTL-PT",
            "TYR-RAV-FTL-TG",
            "TYR-RAV-FTL-TS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TYR-RAV-TRS",
      "name": "Ravener Tremorscythe",
      "move": "7\\"",
      "apl": 3,
      "save": "5+",
      "wounds": 20,
      "keywords": [
        "RAVENER",
        "GREAT DEVOURER",
        "TYRANID",
        "TREMORSCYTHE"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "TYR-RAV-TRS-PT",
          "name": "Pincer Tail",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 3\\"",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "TYR-RAV-TRS-STRC",
          "name": "Scything Talons & Rending Claws",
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
          "id": "TYR-RAV-TRS-BUR",
          "name": "Burrow",
          "text": "When setting up a RAVENER kill team before the battle, your first two operatives must be set up as normal.\\nEach other friendly RAVENER operative thereafter can be set up underground: place it to one side instead of in the killzone.\\n\\nIn the Firefight phase, friendly RAVENER operatives set up underground are activated and can counteract as normal. Whenever a friendly RAVENER operative is underground, it cannot perform any actions other than Burrow.\\nAt the end of the battle, each friendly RAVENER operative that’s underground is incapacitated.\\n\\nFriendly RAVENER operatives can perform the following action:\\n\\n**BURROW (1 AP)**:\\n\\nIf this operative is underground, set it up on your TUNNEL in a location it can be placed (it’s no longer underground, and it can be set up within control range of enemy operatives).\\nUntil the end of the activation/counteraction, subtract 2\\" from its Move stat.\\nAlternatively, instead of resolving the above effect, if this operative is in the killzone and on your TUNNEL, remove it from the killzone: it’s now underground.\\nAn operative cannot perform this action while carrying a marker, or if it isn’t either underground or on your TUNNEL.",
          "ap": 1
        },
        {
          "id": "TYR-RAV-TRS-A-HSH",
          "name": "Hypersensory Hunter",
          "text": "This operative can perform the Charge action while it has a Conceal order if it performed the Burrow action during the same activation/ counteraction."
        },
        {
          "id": "TYR-RAV-TRS-A-PIN",
          "name": "Predatory Instincts",
          "text": "During each friendly RAVENER operative’s activation, it can perform two Fight actions.\\n\\nEach friendly RAVENER operative can counteract regardless of its order. Whenever it does:\\n\\n- You can change its order first, or change its order instead of performing an action (for the latter, still treat it as having counteracted this turning point).\\n- During that counteraction, if it doesn’t perform a mission action it can perform a free Burrow action."
        },
        {
          "id": "TYR-RAV-TRS-A-STA",
          "name": "Subterranean Ambush",
          "text": "Once per turning point in the Firefight phase, after an enemy operative performs an action in\\n which it moves more than 2\\" and ends within 2\\" of your TUNNEL, if this operative is underground\\n and is either ready or hasn’t counteracted during this turning point, you can interrupt to use this rule.\\n\\n If you do, activate or counteract with this operative (as appropriate), but during its activation/\\n counteraction it must fight against or shoot against that enemy operative, and cannot do so\\n against any other enemy operatives until it does (if this isn’t possible, this operative’s activation/\\n counteraction is cancelled and this rule hasn’t been used). After completing this operative’s\\n activation/counteraction, continue that enemy operative’s activation/counteraction (if possible and relevant)."
        },
        {
          "id": "TYR-RAV-TRS-A-TUN",
          "name": "Tunnel",
          "text": "At the end of the Set Up Operatives step, place your Tunnel marker numbered \`0\` on the killzone floor, wholly within your drop zone and touching your killzone edge.\\nAs a STRATEGIC GAMBIT in the first four turning points, you can place your next numbered Tunnel marker on the killzone\\nfloor wholly within 5\\" of your preceding Tunnel marker.\\nThis means that, as the battle progresses, you can have a series of sequentially numbered Tunnel markers (0, 1, 2, 3 and 4).\\nOnce you have placed five Tunnel markers, don’t place any more (i.e. if your battle lasts more than four turning points).\\n\\nYour Tunnel markers and the area between your sequentially numbered markers (i.e. between 0 and 1, 1 and 2, etc.), create your TUNNEL.\\n\\nIn a killzone that uses the hazardous areas rules (e.g. Killzone: Bheta Decima), for the purposes of the Restricted Movement rule, parts of a Tunnel marker that are touching a hazardous area are treated as a hazardous area.\\nIn a killzone that uses the close quarters rules (e.g. Killzone: Tomb World), your TUNNEL and the distance between your Tunnel markers can be measured through Wall terrain."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TYR-RAV-TRS-PT",
            "TYR-RAV-TRS-STRC"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TYR-RAV-VSP",
      "name": "Ravener Venomspitter",
      "move": "7\\"",
      "apl": 3,
      "save": "5+",
      "wounds": 20,
      "keywords": [
        "RAVENER",
        "GREAT DEVOURER",
        "TYRANID",
        "VENOMSPITTER"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "TYR-RAV-VSP-PT",
          "name": "Pincer Tail",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 3\\"",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "TYR-RAV-VSP-VB",
          "name": "Venom Blast",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "Blast",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Range 8\\"",
                "Blast 2\\"",
                "*Poison"
              ]
            },
            {
              "name": "Focused",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Range 8\\"",
                "Piercing 1",
                "*Poison"
              ]
            }
          ]
        },
        {
          "id": "TYR-RAV-VSP-ST",
          "name": "Scything Talons",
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
          "id": "TYR-RAV-VSP-A-PSN",
          "name": "*Poison",
          "text": "In the Resolve Attack Dice step, if you inflict damage with any critical successes, the operative this weapon is being used against gains one of your Poison tokens (if it doesn’t already have one).\\nWhenever an operative that has one of your Poison tokens is activated, inflict D3 damage on it."
        },
        {
          "id": "TYR-RAV-VSP-BUR",
          "name": "Burrow",
          "text": "When setting up a RAVENER kill team before the battle, your first two operatives must be set up as normal.\\nEach other friendly RAVENER operative thereafter can be set up underground: place it to one side instead of in the killzone.\\n\\nIn the Firefight phase, friendly RAVENER operatives set up underground are activated and can counteract as normal. Whenever a friendly RAVENER operative is underground, it cannot perform any actions other than Burrow.\\nAt the end of the battle, each friendly RAVENER operative that’s underground is incapacitated.\\n\\nFriendly RAVENER operatives can perform the following action:\\n\\n**BURROW (1 AP)**:\\n\\nIf this operative is underground, set it up on your TUNNEL in a location it can be placed (it’s no longer underground, and it can be set up within control range of enemy operatives).\\nUntil the end of the activation/counteraction, subtract 2\\" from its Move stat.\\nAlternatively, instead of resolving the above effect, if this operative is in the killzone and on your TUNNEL, remove it from the killzone: it’s now underground.\\nAn operative cannot perform this action while carrying a marker, or if it isn’t either underground or on your TUNNEL.",
          "ap": 1
        },
        {
          "id": "TYR-RAV-VSP-DDS",
          "name": "Distend Dorsal Sac",
          "text": "Until this operative has shot with its venom bolt, until it performs this action again, or until it performs the Burrow action (whichever comes first), all profiles of its venom bolt have the Lethal 5+ weapon rule, have 1 added to their Atk stat and the Range 8\\" weapon rule removed.",
          "ap": 1
        },
        {
          "id": "TYR-RAV-VSP-A-PIN",
          "name": "Predatory Instincts",
          "text": "During each friendly RAVENER operative’s activation, it can perform two Fight actions.\\n\\nEach friendly RAVENER operative can counteract regardless of its order. Whenever it does:\\n\\n- You can change its order first, or change its order instead of performing an action (for the latter, still treat it as having counteracted this turning point).\\n- During that counteraction, if it doesn’t perform a mission action it can perform a free Burrow action."
        },
        {
          "id": "TYR-RAV-VSP-A-TUN",
          "name": "Tunnel",
          "text": "At the end of the Set Up Operatives step, place your Tunnel marker numbered \`0\` on the killzone floor, wholly within your drop zone and touching your killzone edge.\\nAs a STRATEGIC GAMBIT in the first four turning points, you can place your next numbered Tunnel marker on the killzone\\nfloor wholly within 5\\" of your preceding Tunnel marker.\\nThis means that, as the battle progresses, you can have a series of sequentially numbered Tunnel markers (0, 1, 2, 3 and 4).\\nOnce you have placed five Tunnel markers, don’t place any more (i.e. if your battle lasts more than four turning points).\\n\\nYour Tunnel markers and the area between your sequentially numbered markers (i.e. between 0 and 1, 1 and 2, etc.), create your TUNNEL.\\n\\nIn a killzone that uses the hazardous areas rules (e.g. Killzone: Bheta Decima), for the purposes of the Restricted Movement rule, parts of a Tunnel marker that are touching a hazardous area are treated as a hazardous area.\\nIn a killzone that uses the close quarters rules (e.g. Killzone: Tomb World), your TUNNEL and the distance between your Tunnel markers can be measured through Wall terrain."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TYR-RAV-VSP-PT",
            "TYR-RAV-VSP-VB",
            "TYR-RAV-VSP-ST"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TYR-RAV-WAR",
      "name": "Ravener Warrior",
      "move": "7\\"",
      "apl": 3,
      "save": "5+",
      "wounds": 20,
      "keywords": [
        "RAVENER",
        "GREAT DEVOURER",
        "TYRANID",
        "WARRIOR"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "TYR-RAV-WAR-PT",
          "name": "Pincer Tail",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 3\\"",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "TYR-RAV-WAR-ST",
          "name": "Scything Talons",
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
          "id": "TYR-RAV-WAR-BUR",
          "name": "Burrow",
          "text": "When setting up a RAVENER kill team before the battle, your first two operatives must be set up as normal.\\nEach other friendly RAVENER operative thereafter can be set up underground: place it to one side instead of in the killzone.\\n\\nIn the Firefight phase, friendly RAVENER operatives set up underground are activated and can counteract as normal. Whenever a friendly RAVENER operative is underground, it cannot perform any actions other than Burrow.\\nAt the end of the battle, each friendly RAVENER operative that’s underground is incapacitated.\\n\\nFriendly RAVENER operatives can perform the following action:\\n\\n**BURROW (1 AP)**:\\n\\nIf this operative is underground, set it up on your TUNNEL in a location it can be placed (it’s no longer underground, and it can be set up within control range of enemy operatives).\\nUntil the end of the activation/counteraction, subtract 2\\" from its Move stat.\\nAlternatively, instead of resolving the above effect, if this operative is in the killzone and on your TUNNEL, remove it from the killzone: it’s now underground.\\nAn operative cannot perform this action while carrying a marker, or if it isn’t either underground or on your TUNNEL.",
          "ap": 1
        },
        {
          "id": "TYR-RAV-WAR-A-IB",
          "name": "Instinctive Behaviour",
          "text": "Whenever this operative is shooting against, fighting against or retaliating against a wounded enemy operative, or an enemy operative that performed the Fall Back action during this turning point, this operative’s weapons have the Lethal 5+ weapon rule."
        },
        {
          "id": "TYR-RAV-WAR-A-PIN",
          "name": "Predatory Instincts",
          "text": "During each friendly RAVENER operative’s activation, it can perform two Fight actions.\\n\\nEach friendly RAVENER operative can counteract regardless of its order. Whenever it does:\\n\\n- You can change its order first, or change its order instead of performing an action (for the latter, still treat it as having counteracted this turning point).\\n- During that counteraction, if it doesn’t perform a mission action it can perform a free Burrow action."
        },
        {
          "id": "TYR-RAV-WAR-A-TUN",
          "name": "Tunnel",
          "text": "At the end of the Set Up Operatives step, place your Tunnel marker numbered \`0\` on the killzone floor, wholly within your drop zone and touching your killzone edge.\\nAs a STRATEGIC GAMBIT in the first four turning points, you can place your next numbered Tunnel marker on the killzone\\nfloor wholly within 5\\" of your preceding Tunnel marker.\\nThis means that, as the battle progresses, you can have a series of sequentially numbered Tunnel markers (0, 1, 2, 3 and 4).\\nOnce you have placed five Tunnel markers, don’t place any more (i.e. if your battle lasts more than four turning points).\\n\\nYour Tunnel markers and the area between your sequentially numbered markers (i.e. between 0 and 1, 1 and 2, etc.), create your TUNNEL.\\n\\nIn a killzone that uses the hazardous areas rules (e.g. Killzone: Bheta Decima), for the purposes of the Restricted Movement rule, parts of a Tunnel marker that are touching a hazardous area are treated as a hazardous area.\\nIn a killzone that uses the close quarters rules (e.g. Killzone: Tomb World), your TUNNEL and the distance between your Tunnel markers can be measured through Wall terrain."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TYR-RAV-WAR-PT",
            "TYR-RAV-WAR-ST"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "TYR-RAV-WRK",
      "name": "Ravener Wrecker",
      "move": "7\\"",
      "apl": 3,
      "save": "4+",
      "wounds": 20,
      "keywords": [
        "RAVENER",
        "GREAT DEVOURER",
        "TYRANID",
        "WRECKER"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "TYR-RAV-WRK-BM",
          "name": "Bone Mace",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Range 3\\"",
                "Piercing 1",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "TYR-RAV-WRK-STCC",
          "name": "Scything Talons & Crushing Claws",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "*Crush"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "TYR-RAV-WRK-A-CRS",
          "name": "*Crush",
          "text": "Whenever you strike, you and your opponent roll-off, adding 1 to your result if the operative this weapon is being used against has a Wounds stat of 9 or less. If you win, inflict additional damage on that operative equal to the difference between the dice results (to a maximum of 3 additional damage)."
        },
        {
          "id": "TYR-RAV-WRK-BUR",
          "name": "Burrow",
          "text": "When setting up a RAVENER kill team before the battle, your first two operatives must be set up as normal.\\nEach other friendly RAVENER operative thereafter can be set up underground: place it to one side instead of in the killzone.\\n\\nIn the Firefight phase, friendly RAVENER operatives set up underground are activated and can counteract as normal. Whenever a friendly RAVENER operative is underground, it cannot perform any actions other than Burrow.\\nAt the end of the battle, each friendly RAVENER operative that’s underground is incapacitated.\\n\\nFriendly RAVENER operatives can perform the following action:\\n\\n**BURROW (1 AP)**:\\n\\nIf this operative is underground, set it up on your TUNNEL in a location it can be placed (it’s no longer underground, and it can be set up within control range of enemy operatives).\\nUntil the end of the activation/counteraction, subtract 2\\" from its Move stat.\\nAlternatively, instead of resolving the above effect, if this operative is in the killzone and on your TUNNEL, remove it from the killzone: it’s now underground.\\nAn operative cannot perform this action while carrying a marker, or if it isn’t either underground or on your TUNNEL.",
          "ap": 1
        },
        {
          "id": "TYR-RAV-WRK-A-PIN",
          "name": "Predatory Instincts",
          "text": "During each friendly RAVENER operative’s activation, it can perform two Fight actions.\\n\\nEach friendly RAVENER operative can counteract regardless of its order. Whenever it does:\\n\\n- You can change its order first, or change its order instead of performing an action (for the latter, still treat it as having counteracted this turning point).\\n- During that counteraction, if it doesn’t perform a mission action it can perform a free Burrow action."
        },
        {
          "id": "TYR-RAV-WRK-A-RIC",
          "name": "Reinforced Carapace",
          "text": "Normal and Critical Dmg of 4 or more inflicts 1 less damage on this operative."
        },
        {
          "id": "TYR-RAV-WRK-A-TUN",
          "name": "Tunnel",
          "text": "At the end of the Set Up Operatives step, place your Tunnel marker numbered \`0\` on the killzone floor, wholly within your drop zone and touching your killzone edge.\\nAs a STRATEGIC GAMBIT in the first four turning points, you can place your next numbered Tunnel marker on the killzone\\nfloor wholly within 5\\" of your preceding Tunnel marker.\\nThis means that, as the battle progresses, you can have a series of sequentially numbered Tunnel markers (0, 1, 2, 3 and 4).\\nOnce you have placed five Tunnel markers, don’t place any more (i.e. if your battle lasts more than four turning points).\\n\\nYour Tunnel markers and the area between your sequentially numbered markers (i.e. between 0 and 1, 1 and 2, etc.), create your TUNNEL.\\n\\nIn a killzone that uses the hazardous areas rules (e.g. Killzone: Bheta Decima), for the purposes of the Restricted Movement rule, parts of a Tunnel marker that are touching a hazardous area are treated as a hazardous area.\\nIn a killzone that uses the close quarters rules (e.g. Killzone: Tomb World), your TUNNEL and the distance between your Tunnel markers can be measured through Wall terrain."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "TYR-RAV-WRK-BM",
            "TYR-RAV-WRK-STCC"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "TYR-RAV-S-DFB",
      "name": "Death From Below",
      "text": "Whenever a friendly RAVENER operative is fighting:\\n\\n- If it’s performed the Burrow action during that activation/counteraction, its melee weapons have the Balanced weapon rule.\\n- If it’s on your TUNNEL, its melee weapons have the Ceaseless weapon rule.",
      "kind": "strategy"
    },
    {
      "id": "TYR-RAV-S-TL",
      "name": "Tunnel Lurkers",
      "text": "Whenever a friendly RAVENER operative is on your TUNNEL it’s in cover, unless it’s within 2\\" of the active operative. Treat this as cover provided by Light terrain (therefore it’s affected by rules that prevent this, e.g. Seek Light and Vantage terrain).",
      "kind": "strategy"
    },
    {
      "id": "TYR-RAV-S-WCE",
      "name": "Whipcord Emergence",
      "text": "Whenever an operative is shooting a friendly RAVENER operative:\\n\\n- f that friendly operative has performed the Burrow action during that turning point, you can re-roll one of your defence dice.\\n- f that friendly operative is on your TUNNEL, you can re-roll any of your defence dice.",
      "kind": "strategy"
    },
    {
      "id": "TYR-RAV-S-WOOS",
      "name": "Writhe Out Of Sight",
      "text": "Select one friendly RAVENER operative in the killzone. That friendly operative can immediately perform a free Burrow action. If it’s within 2\\" of your TUNNEL, it can immediately perform a free Fall Back or Reposition action before it does so.",
      "kind": "strategy"
    },
    {
      "id": "TYR-RAV-T-BS",
      "name": "Burrowing Strike",
      "text": "Use this firefight ploy when a friendly RAVENER operative performs the Burrow action. Before that operative is removed from the killzone, or after setting it up on your TUNNEL, inflict D3+1 damage on each enemy operative within its control range (roll separately for each).\\nYou cannot use this ploy in the Strategy phase, or during a FELLTALON operative’s activation or counteraction if it performs the Toxic Lunge action (and vice versa).",
      "kind": "firefight"
    },
    {
      "id": "TYR-RAV-T-DF",
      "name": "Death Frenzy",
      "text": "Use this firefight ploy when a friendly RAVENER operative is incapacitated. Before that operative is removed from the killzone, inflict D3 damage on each enemy operative within its control range (roll separately for each).\\nIf that friendly operative is a VENOMSPITTER that’s currently benefitting from the effects of its Distend Dorsal Sac action, inflict 2D3 damage instead.",
      "kind": "firefight"
    },
    {
      "id": "TYR-RAV-T-SE",
      "name": "Slithering Evasion",
      "text": "Use this firefight ploy during a friendly RAVENER operative’s activation or counteraction, before or after it performs an action. During that activation/ counteraction, that operative can:\\n\\n- Perform the Fall Back action for 1 less AP.\\n- Perform the Charge action while within control range of an enemy operative, and can leave that operative’s control range to do so (but then normal requirements for that move apply).",
      "kind": "firefight"
    },
    {
      "id": "TYR-RAV-T-STH",
      "name": "Subterranean Horror",
      "text": "Use this firefight ploy when an enemy operative is performing the Fight action and selects a friendly RAVENER operative on your TUNNEL to fight against.\\nIn the Resolve Attack Dice step of that sequence, you resolve the first attack dice (i.e. defender instead of attacker).",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "TYR-RAV-CPC",
      "name": "Chromatospore Camouflage",
      "text": "Whenever an operative is shooting a friendly RAVENER operative, if you can retain any cover saves, you can retain one additional cover save. This isn’t cumulative with improved cover saves from Vantage terrain."
    },
    {
      "id": "TYR-RAV-AB",
      "name": "Acid Blood",
      "text": "Whenever a friendly RAVENER operative is fighting or retaliating, whenever an attack dice inflicts damage on it, roll one D6: on a 5+, inflict 1 damage on the enemy operative in that sequence."
    },
    {
      "id": "TYR-RAV-MMF",
      "name": "Metamorphic Flesh",
      "text": "Whenever a friendly RAVENER operative is activated, it regains up to D3 lost wounds."
    },
    {
      "id": "TYR-RAV-HS",
      "name": "Heightened Senses",
      "text": "Once per battle, after rolling off to decide initiative, if a friendly RAVENER operative is underground and an enemy operative is within 5\\" of your TUNNEL, you can re-roll your dice."
    }
  ],
  "repeatable": [
    "WARRIOR"
  ],
  "size": 5
}
`;export{e as default};