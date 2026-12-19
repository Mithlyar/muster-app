var e=`{
  "schemaVersion": 1,
  "id": "IMP-WS",
  "name": "Wolf Scouts",
  "faction": "IMP",
  "archetypes": [
    "Seek And Destroy",
    "Recon"
  ],
  "description": "Wolf Scout kill teams are their Great Company's most feared and accomplished hunters, roving far ahead of the Space Wolves' strike forces on solitary, unsupported missions. They cause death and anarchy behind enemy lines through assassination, sabotage and more besides, often while cloaked in strange mists or furious storms.",
  "composition": "A WOLF SCOUTS KillTeam is composed of:\\n - 1 WOLF SCOUT FENRISIAN WOLF\\n - 5 WOLF SCOUT operatives selected from the following list:\\n   - PACK LEADER\\n   - FANGBEARER\\n   - FROSTEYE\\n   - GUNNER\\n   - TRAPMASTER\\n   - RUNE PRIEST SKJALD\\n   - HUNTER\\n\\n Other than HUNTER operatives, your kill team can only include each operative on this list once.",
  "factionRules": [
    {
      "id": "IMP-WS-LDR-ES",
      "name": "Elemental Storm",
      "text": "STRATEGIC GAMBIT. Remove your Storm marker from the killzone (if any), then place it in the killzone.\\nWhenever an operative is within 6\\" horizontally of your Storm marker, it’s within your STORM.\\n\\nEach friendly WOLF SCOUT operative can perform the Charge action while it has a Conceal order if it ends that action within your STORM."
    },
    {
      "id": "IMP-WS-LDR-HA",
      "name": "Hunting Astartes",
      "text": "During each friendly WOLF SCOUT operative’s activation, it can perform either two Shoot actions or two Fight actions. If it’s two Shoot actions:\\n- 1 additional AP must be spent for the second action if both actions are using a plasma gun or plasma pistol.\\n- You cannot select two PSYCHIC ranged weapons.\\n\\nEach friendly WOLF SCOUT operative can counteract regardless of its order. Whenever it does so within your STORM, you can change its order first, or change its order instead of performing an action (for the latter, still treat it as having counteracted this turning point)."
    }
  ],
  "options": [],
  "operatives": [
    {
      "id": "IMP-WS-LDR",
      "name": "Pack Leader",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 13,
      "keywords": [
        "WOLF SCOUT",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "SPACE WOLVES",
        "PACK",
        "LEADER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-WS-LDR-PP",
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
          "id": "IMP-WS-LDR-PW",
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
          "id": "IMP-WS-LDR-GV",
          "name": "Grizzled Veteran",
          "text": "The first time this operative would be incapacitated during the battle, it is not incapacitated, has 1 wound remaining and cannot be incapacitated for the remainder of the action. All remaining attack dice are discarded (including yours if this operative is fighting or retaliating). You cannot use the Counterattack firefight ploy or inflict damage as a result of the Savage Fighters strategy ploy at the end of that action."
        },
        {
          "id": "IMP-WS-LDR-LG",
          "name": "Lupine Guile",
          "text": "Once per battle, after rolling off to decide initiative, if this operative is in the killzone, you can re-roll your dice."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-WS-LDR-PP",
            "IMP-WS-LDR-PW"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-WS-FB",
      "name": "Fangbearer",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 13,
      "keywords": [
        "WOLF SCOUT",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "SPACE WOLVES",
        "FANGBEARER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-WS-FB-ABP",
          "name": "Absolver Bolt Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "4/5",
              "rules": [
                "Range 9\\"",
                "Piercing Crits 1"
              ]
            }
          ]
        },
        {
          "id": "IMP-WS-FB-CB",
          "name": "Combat Blade",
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
          "id": "IMP-WS-FB-HB",
          "name": "Healing Balms",
          "text": "Select one friendly WOLF SCOUT operative within this operative’s control range to regain up to D3+3 lost wounds.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "IMP-WS-FB-SC",
          "name": "Spiritual Chirurgy",
          "text": "You can ignore any changes to the stats of friendly WOLF SCOUT operatives (excluding FENRISIAN WOLF) from being injured (including their weapons’ stats). Note that friendly operatives have this rule if you select this operative for the battle (even if it’s incapacitated later)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-WS-FB-ABP",
            "IMP-WS-FB-CB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-WS-FE",
      "name": "Frosteye",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 13,
      "keywords": [
        "WOLF SCOUT",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "SPACE WOLVES",
        "FROSTEYE"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-WS-FE-IBC",
          "name": "Instigator Bolt Carbine",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "3+",
              "dmg": "3/4",
              "rules": [
                "Piercing Crits 1",
                "Silent"
              ]
            }
          ]
        },
        {
          "id": "IMP-WS-FE-CB",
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
          "id": "IMP-WS-FE-HS",
          "name": "Hunter's Senses",
          "text": "Select one of the following rules for this operative’s instigator bolt carbine to have until the start of its next activation:\\n - Severe.\\n - Saturate, and whenever this operative is shooting with that weapon, enemy operatives cannot be obscured.\\n\\n This operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "IMP-WS-FE-SVE",
          "name": "Storm-Veiled Execution",
          "text": "Whenever this operative is within your STORM:\\n- It can perform the Guard action regardless of the killzone (see close quarters rules, Kill Team Core Book).\\n- It can perform the Guard action while it has a Conceal order, but if it does, it cannot perform more than one Shoot action for the rest of the turning point (i.e. it cannot Shoot both during the interruption and during counteract)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-WS-FE-IBC",
            "IMP-WS-FE-CB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-WS-GNR",
      "name": "Gunner",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 13,
      "keywords": [
        "WOLF SCOUT",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "SPACE WOLVES",
        "GUNNER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-WS-GNR-PG",
          "name": "Plasma Gun",
          "type": "ranged",
          "default": true,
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
          "id": "IMP-WS-GNR-CB",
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
          "id": "IMP-WS-GNR-TF",
          "name": "Tempest's Fury",
          "text": "Whenever this operative is within your STORM:\\n- All profiles of its plasma gun have the Punishing weapon rule.\\n- Its plasma gun (supercharge) doesn’t have the Hot weapon rule."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-WS-GNR-PG",
            "IMP-WS-GNR-CB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-WS-HNT",
      "name": "Hunter",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 13,
      "keywords": [
        "WOLF SCOUT",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "SPACE WOLVES",
        "HUNTER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-WS-HNT-PP",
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
          "id": "IMP-WS-HNT-CB",
          "name": "Combat Blade",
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
          "id": "IMP-WS-HNT-FT",
          "name": "Fierce Temperament",
          "text": "Whenever this operative is within your STORM, its weapons have the Severe weapon rule."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-WS-HNT-PP",
            "IMP-WS-HNT-CB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-WS-RP",
      "name": "Rune Priest Skjald",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 13,
      "keywords": [
        "WOLF SCOUT",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "SPACE WOLVES",
        "PSYKER",
        "RUNE PRIEST SKJALD"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-WS-RP-BP",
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
          "id": "IMP-WS-RP-JOTWW",
          "name": "Jaws of the World Wolf",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "3/5",
              "rules": [
                "Psychic",
                "Blast 2\\"",
                "Severe"
              ]
            }
          ]
        },
        {
          "id": "IMP-WS-RP-TC",
          "name": "Thunderclap",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "2+",
              "dmg": "2/2",
              "rules": [
                "Psychic",
                "Range 6\\"",
                "Saturate",
                "Seek Light",
                "Stun",
                "Torrent 2\\""
              ]
            }
          ]
        },
        {
          "id": "IMP-WS-RP-RS",
          "name": "Runic Stave",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "4/6",
              "rules": [
                "Psychic",
                "Shock"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "IMP-WS-RP-CTS",
          "name": "Call the Storm",
          "text": "PSYCHIC. Remove your Storm marker from the killzone (if any), then place it in the killzone.\\n\\nPSYCHIC. Alternatively, instead of resolving the above effect, select one friendly WOLF SCOUT operative.\\nUntil the start of this operative’s next activation, until it’s incapacitated or until it performs this action again (whichever comes first),\\nwhenever that friendly operative is within your STORM and more than 3\\" from the active operative, it’s obscured.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "IMP-WS-RP-CTR",
          "name": "Cast the Runes",
          "text": "After selecting this operative, before the battle, roll three D6 and put them to one side.\\nFor each result of 1-4, you can use the Command Re-roll firefight ploy for OCP once during the turning point that matches the result.\\nFor each result of 5-6, you gain 1CP.\\nFor example, if you roll 2, 2 and 5, you gain 1CP and twice during the second turning point you can use Command Re-roll for 0CP"
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-WS-RP-BP",
            "IMP-WS-RP-JOTWW",
            "IMP-WS-RP-TC",
            "IMP-WS-RP-RS"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-WS-TM",
      "name": "Trapmaster",
      "move": "7\\"",
      "apl": 3,
      "save": "3+",
      "wounds": 13,
      "keywords": [
        "WOLF SCOUT",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "SPACE WOLVES",
        "TRAPMASTER"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "IMP-WS-TM-PP",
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
          "id": "IMP-WS-TM-CB",
          "name": "Combat Blade",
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
          "id": "IMP-WS-TM-HWM",
          "name": "Haywire Mine",
          "text": "This operative is carrying your Haywire Mine marker.\\nIt can perform the Pick Up Marker action on that marker, but that marker cannot be placed within another operative’s control range (if this operative is incapacitated while carrying that marker and that marker cannot be placed, it’s removed with this operative)."
        },
        {
          "id": "IMP-WS-TM-PM",
          "name": "Proximity Mine",
          "text": "The first time your Haywire Mine marker is within another operative’s control range, remove that marker, subtract 1 from that operative’s APL stat until the end of its next activation,\\nand inflict 2D3+3 damage on it (or D3+6 if that marker is within 6\\" horizontally of your Storm marker);\\nif it isn’t incapacitated, end its action (if any), even if that action’s effects aren’t fulfilled.\\nIf it cannot be placed, move it the minimum amount to do so. Note that this operative is ignored for these effects (i.e. it cannot set it off or take damage from that marker)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-WS-TM-PP",
            "IMP-WS-TM-CB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "IMP-WS-WLF",
      "name": "Fenrisian Wolf",
      "move": "8\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 9,
      "keywords": [
        "WOLF SCOUT",
        "IMPERIUM",
        "ADEPTUS ASTARTES",
        "SPACE WOLVES",
        "FENRISIAN WOLF"
      ],
      "base": 60,
      "weapons": [
        {
          "id": "IMP-WS-WLF-F",
          "name": "Fangs",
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
          "id": "IMP-WS-WLF-IP",
          "name": "Instinctive Predator",
          "text": "This operative cannot perform any actions other than Charge, Dash, Fall Back, Fight, Guard and Reposition. It cannot use any weapons that aren’t on its datacard. This operative can perform the Charge action while it has a Conceal order."
        },
        {
          "id": "IMP-WS-WLF-P",
          "name": "Pounce",
          "text": "Once per battle STRATEGIC GAMBIT. If this operative’s APL stat is 2 or more, this operative can perform a free Charge, Fall Back or Reposition action.\\nIf it does, until the end of its next activation, subtract 1 from its APL stat and it cannot perform any of the aforementioned actions."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "IMP-WS-WLF-F"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "IMP-WS-CBTS",
      "name": "Cloaked By The Storm",
      "text": "Whenever an operative is shooting a friendly WOLF SCOUT operative that’s within your STORM, you can re-roll one of your defence dice.",
      "kind": "strategy"
    },
    {
      "id": "IMP-WS-TW",
      "name": "Tempestuous Wrath",
      "text": "Whenever a friendly WOLF SCOUT operative is fighting or retaliating, if it’s within your STORM or was within your STORM at the start of the activation, its melee weapons have the Balanced weapon rule.",
      "kind": "strategy"
    },
    {
      "id": "IMP-WS-SB",
      "name": "Storm's Bite",
      "text": "Whenever a friendly WOLF SCOUT operative is fighting against an enemy operative that is within your STORM, subtract 1 from the Atk stat of that enemy operative's melee weapons (to a minimum of 3).",
      "kind": "strategy"
    },
    {
      "id": "IMP-WS-SF",
      "name": "Savage Fighters",
      "text": "Whenever a friendly WOLF SCOUT operative finishes retaliating, if it wasn’t incapacitated, you can inflict D3+1 damage on the enemy operative in that sequence.",
      "kind": "strategy"
    },
    {
      "id": "IMP-WS-AS",
      "name": "Acute Senses",
      "text": "Use this firefight ploy when a friendly WOLF SCOUT operative performs the Shoot action and you’re selecting a valid target. Until the end of that action, that friendly operative’s ranged weapons have the Range 6\\" and Seek Light weapon rules and enemy operatives cannot be obscured.",
      "kind": "firefight"
    },
    {
      "id": "IMP-WS-CA",
      "name": "Counterattack",
      "text": "Use this firefight ploy at the end of an enemy operative’s activation, or after an enemy operative performs the Fight action. One friendly WOLF SCOUT operative can immediately perform a free Fight action, but you cannot select any other enemy operative to fight against during that action.",
      "kind": "firefight"
    },
    {
      "id": "IMP-WS-TBL",
      "name": "Touched By Lokyar",
      "text": "Use this firefight ploy after rolling your attack dice for a friendly WOLF SCOUT operative (excluding FENRISIAN WOLF), if it’s fighting more than 5\\" from other friendly operatives. You can re-roll any of your attack dice.",
      "kind": "firefight"
    },
    {
      "id": "IMP-WS-THP",
      "name": "Transhuman Physiology",
      "text": "Use this firefight ploy when an operative is shooting a friendly WOLF SCOUT operative (excluding FENRISIAN WOLF), in the Roll Defence Dice step. You can retain one of your normal successes as a critical success instead.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "IMP-WS-FW",
      "name": "Frost Weapons",
      "text": "Whenever a friendly WOLF SCOUT operative is wholly within your STORM, its combat blades (if any) has the Lethal 5+ weapon rule"
    },
    {
      "id": "IMP-WS-RC",
      "name": "Runic Charms",
      "text": "Once per turning point, when an operative is shooting a friendly WOLF SCOUT operative (excluding FENRISIAN WOLF) that is wholly within your STORM, at the start of the Roll Defence Dice step, you can use this rule.\\n If you do, worsen the x of the Piercing weapon rule by 1 (if any) until the end of that sequence.\\n Note that Piercing 1 would therefore be ignored."
    },
    {
      "id": "IMP-WS-WTNL",
      "name": "Wolfteeth Necklaces",
      "text": "Once per turning point, when a friendly WOLF SCOUT operative (excluding FENRISIAN WOLF) is shooting, fighting or retaliating, if you roll two or more fails, you can discard one of them to retain another as a normal success instead."
    },
    {
      "id": "IMP-WS-TT",
      "name": "Talismanic Trophies",
      "text": "Whenever a friendly WOLF SCOUT operative (excluding FENRISIAN WOLF) that's wholly within your STORM is fighting or retaliating, in the Resolve Attack Dice step, you can subtract 1 from the damage inflicted on it from one normal success."
    }
  ],
  "repeatable": [
    "HUNTER"
  ],
  "size": 6
}
`;export{e as default};