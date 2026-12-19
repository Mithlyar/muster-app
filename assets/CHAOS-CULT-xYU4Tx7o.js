var e=`{
  "schemaVersion": 1,
  "id": "CHAOS-CULT",
  "name": "Chaos Cult",
  "faction": "CHAOS",
  "archetypes": [
    "Infiltration",
    "Seek And Destroy"
  ],
  "description": "Wherever bitterness and discontent fester, so does the worship of the Dark Gods take hold. Zealous bands of cultists throng to the banners of malefic powers. The most monstrous of these zealots are warped beyond recognition, sprouting chitinous claws, leathery wings and all manner of mutations with which to slaughter their enemies.",
  "composition": "A CHAOS CULT killteam is composed of:\\n\\n- 1 CULT DEMAGOGUE operative\\n- 2 BLESSED BLADE operatives\\n- 9 CHAOS DEVOTEE operatives\\n- 1 ICONARCH operative\\n- 1 MINDWITCH operative",
  "factionRules": [
    {
      "id": "CHAOS-CULT-DEMA-A-AG",
      "name": "Accursed Gifts",
      "text": "ACCURSED GIFTS are rules that friendly CHAOS CULT operatives gain when they turn into another operative type (see Mutation faction rule).\\nThe first time a friendly DEVOTEE operative turns into a MUTANT operative during the battle, select your primary ACCURSED GIFT.\\nThe first time a friendly MUTANT operative turns into a TORMENT operative during the battle, select your secondary ACCURSED GIFT.\\n\\nAll friendly MUTANT operatives have your primary ACCURSED GIFT, and all friendly TORMENT operatives have your primary and secondary ACCURSED GIFTS. You cannot select the same ACCURSED GIFT more than once per battle."
    },
    {
      "id": "CHAOS-CULT-DEMA-A-MUT",
      "name": "Mutate",
      "text": "During the battle, friendly CHAOS CULT operatives can MUTATE as follows:\\n\\n - As a STRATEGIC GAMBIT, you can MUTATE a number of friendly CHAOS CULT operatives based on the turning point as follows: TP1 = 2, TP2 = 2, TP3 = 3, TP4+ = 4.\\n - Whenever a friendly DEVOTEE operative incapacitates an enemy operative within its control range, it can MUTATE.\\n - Each operative cannot MUTATE more than once per turning point.\\n\\n Whenever a friendly operative MUTATES, select one of the following:\\n\\n - If it’s a DEVOTEE operative, turn it into a MUTANT operative.\\n - If it’s a MUTANT operative, turn it into a TORMENT operative (max twice per turning point).\\n - It can regain up to D3+1 lost wounds.\\n\\n You cannot have more than five MUTANT operatives and three TORMENT operatives at once. Whenever a friendly operative turns into a new operative:\\n\\n - Swap the miniatures, ensuring the centre of the new miniature’s base is as close as possible to where the centre of the old miniature’s base was. This can put it within control range of enemy operatives, and if the old miniature was, the new miniature must be if possible.\\n - The new operative type loses a number of wounds equal to the lost wounds of its preceding operative type.\\n - It’s still the same operative for any rules it’s already been selected for. The operative is simply a new operative type and will use that new type’s miniature and datacard rules."
    }
  ],
  "options": [
    {
      "id": "CHAOS-CULT-MUT-AG-WINGED-MUT",
      "name": "Deformed Wings",
      "text": "Whenever this operative is climbing up, you can treat the vertical distance as 2\\" (regardless of how far the operative actually moves vertically). Whenever this operative is dropping, ignore the vertical distance."
    },
    {
      "id": "CHAOS-CULT-MUT-AG-FLEET-MUT",
      "name": "Fleet",
      "text": "Add 1\\" to this operative’s Move stat."
    },
    {
      "id": "CHAOS-CULT-MUT-AG-CHIT-MUT",
      "name": "Chitinous",
      "text": "Improve this operative’s Save stat by 1."
    },
    {
      "id": "CHAOS-CULT-MUT-AG-HORNED-MUT",
      "name": "Horned",
      "text": "Whenever this operative ends its move during the Charge action, you can inflict 1 damage on one enemy operative within its control range."
    },
    {
      "id": "CHAOS-CULT-MUT-AG-SINEW-MUT",
      "name": "Sinewed",
      "text": "You can ignore any changes to the Hit stat of this operative’s melee weapons from being injured. This operative’s melee weapons have the Brutal weapon rule."
    },
    {
      "id": "CHAOS-CULT-MUT-AG-BARBED-MUT",
      "name": "Barbed",
      "text": "Whenever this operative is fighting or retaliating:\\n- Enemy operatives cannot assist.\\n- The first time you strike during that sequence, also inflict 1 damage on each other enemy operative within this operative’s control range, or D3 damage instead if this operative is a TORMENT (roll separately for each)."
    }
  ],
  "operatives": [
    {
      "id": "CHAOS-CULT-DEMA",
      "name": "Cult Demagogue",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "CHAOS CULT",
        "CHAOS",
        "LEADER",
        "DARK COMMUNE",
        "CULT DEMAGOGUE"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-CULT-DEMA-P",
          "name": "Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "2/3",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-CULT-DEMA-DSR",
          "name": "Diabolical Stave",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/6",
              "rules": [
                "Range 2\\"",
                "Stun"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-CULT-DEMA-DSM",
          "name": "Diabolical Stave",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/6",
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
          "id": "CHAOS-CULT-DEMA-IS",
          "name": "Incite Slaughter",
          "text": "**SUPPORT** One other friendly CHAOS CULT operative visible to and within 9\\" of this operative can immediately perform a free Fight action.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "CHAOS-CULT-DEMA-IU",
          "name": "Incite Urgency",
          "text": "**SUPPORT** One other friendly CHAOS CULT operative visible to and within 9\\" of this operative can immediately perform a free Charge or Dash action (for the former, it cannot move more than 3\\").\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-CULT-DEMA-P",
            "CHAOS-CULT-DEMA-DSR",
            "CHAOS-CULT-DEMA-DSM"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-CULT-BLBL",
      "name": "Blessed Blade",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "CHAOS CULT",
        "CHAOS",
        "DARK COMMUNE",
        "BLESSED BLADE"
      ],
      "base": 28,
      "weapons": [
        {
          "id": "CHAOS-CULT-BLBL-CB",
          "name": "Commune Blade",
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
          "id": "CHAOS-CULT-BLBL-A-AIP",
          "name": "Attuned In Purpose",
          "text": "Whenever this operative is activated, you can activate another ready friendly BLESSED BLADE operative within 6\\" of it at the same time. Complete their activations action by action in any order."
        },
        {
          "id": "CHAOS-CULT-BLBL-A-CTD",
          "name": "Cut Them Down",
          "text": "Whenever an enemy operative performs the Fall Back action while within control range of this operative, you can use this rule.\\nIf you do, inflict D3+1 damage on that enemy operative before it moves. If that enemy operative is within control range of two of these operatives, inflict 2D3+2 damage instead."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-CULT-BLBL-CB"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-CULT-ICON",
      "name": "Iconarch",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "CHAOS CULT",
        "CHAOS",
        "DARK COMMUNE",
        "ICONARCH"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-CULT-ICON-BS",
          "name": "Burning Censer",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "2+",
              "dmg": "4/4",
              "rules": [
                "Range 5\\"",
                "Saturate",
                "Torrent 2\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-CULT-ICON-P",
          "name": "Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "2/3",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-CULT-ICON-CMW",
          "name": "Crude Melee Weapon",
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
          "id": "CHAOS-CULT-ICON-A-IB",
          "name": "Icon Bearer",
          "text": "Whenever determining control of a marker, treat this operative’s APL stat as 1 higher. Note this isn’t a change to its APL stat, so any changes are cumulative with this."
        },
        {
          "id": "CHAOS-CULT-ICON-RI",
          "name": "Ruinous Icon",
          "text": "**PSYCHIC**\\nSelect one of the following effects to last until the start of this operative’s next activation, until it’s incapacitated or until it performs this action again (whichever comes first):\\n\\n- **Invigoration:** Whenever a friendly CHAOS CULT operative is within 4\\" of this operative, Normal and Critical Dmg of 4 or more inflicts 1 less damage on that operative.\\n- **Deterioration:** Whenever an enemy operative is within 4\\" of this operative, Normal and Critical Dmg inflicts 1 more damage on that operative.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-CULT-ICON-BS",
            "CHAOS-CULT-ICON-P",
            "CHAOS-CULT-ICON-CMW"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-CULT-MW",
      "name": "Mindwitch",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 8,
      "keywords": [
        "CHAOS CULT",
        "CHAOS",
        "DARK COMMUNE",
        "PSYKER",
        "MINDWITCH"
      ],
      "base": 32,
      "weapons": [
        {
          "id": "CHAOS-CULT-MW-IG",
          "name": "Infernal Gaze",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "3+",
              "dmg": "0/0",
              "rules": [
                "Psychic",
                "Range 6\\"",
                "Devastating 2",
                "Lethal 3+"
              ]
            }
          ]
        },
        {
          "id": "CHAOS-CULT-MW-F",
          "name": "Fists",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "3",
              "hit": "5+",
              "dmg": "1/2",
              "rules": []
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-CULT-MW-HD",
          "name": "Heinous Deluge",
          "text": "**PSYCHIC**\\nSelect one enemy operative that is a valid target for this operative. Until the end of that operative’s next activation, subtract 1 from its APL stat.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        },
        {
          "id": "CHAOS-CULT-MW-MV",
          "name": "Malefic Vortex",
          "text": "**PSYCHIC**\\nRemove your Malefic Vortex marker from the killzone (if any). Then place your Malefic Vortex marker visible to this operative, or on Vantage terrain of a terrain feature that’s visible to this operative.\\nInflict 1 damage on each enemy operative within 2\\" of that marker. In addition, in the Ready step of each Strategy phase, inflict 1 damage on each enemy operative within 2\\" of that marker.\\n\\nThis operative cannot perform this action while within control range of an enemy operative.",
          "ap": 1
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-CULT-MW-IG",
            "CHAOS-CULT-MW-F"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-CULT-DEV",
      "name": "Chaos Devotee",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "CHAOS CULT",
        "CHAOS",
        "DEVOTEE"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "CHAOS-CULT-DEV-P",
          "name": "Pistol",
          "type": "ranged",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "2/3",
              "rules": [
                "Range 8\\""
              ]
            }
          ]
        },
        {
          "id": "CHAOS-CULT-DEV-CMW",
          "name": "Crude Melee Weapon",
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
          "id": "CHAOS-CULT-DEV-A-GA",
          "name": "Group Activation",
          "text": "Whenever this operative is expended, you must then activate one other ready friendly CHAOS CULT DEVOTEE operative (if able) before your opponent activates.\\nWhen that other operative is expended, your opponent then activates as normal (in other words, you cannot activate more than two operatives in succession with this rule)."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-CULT-DEV-P",
            "CHAOS-CULT-DEV-CMW"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-CULT-MUT",
      "name": "Chaos Mutant",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 7,
      "keywords": [
        "CHAOS CULT",
        "CHAOS",
        "MUTANT"
      ],
      "base": 25,
      "weapons": [
        {
          "id": "CHAOS-CULT-MUT-BA",
          "name": "Blasphemous Appendages",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "4",
              "hit": "4+",
              "dmg": "3/4",
              "rules": [
                "Ceaseless",
                "Rending"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-CULT-MUT-A-AM",
          "name": "Accursed Mutant",
          "text": "This operative cannot perform unique actions. You must spend 1 additional AP for this operative to perform the Pick Up Marker and mission actions (excluding Operate Hatch)."
        },
        {
          "id": "CHAOS-CULT-MUT-A-UR",
          "name": "Unnatural Regeneration",
          "text": "Whenever an attack dice inflicts damage of 3 or more on this operative, roll one D6: on a 5+, subtract 1 from that inflicted damage."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-CULT-MUT-BA"
          ],
          "choose": []
        }
      ]
    },
    {
      "id": "CHAOS-CULT-TOR",
      "name": "Chaos Torment",
      "move": "6\\"",
      "apl": 2,
      "save": "5+",
      "wounds": 13,
      "keywords": [
        "CHAOS CULT",
        "CHAOS",
        "TORMENT"
      ],
      "base": 40,
      "weapons": [
        {
          "id": "CHAOS-CULT-TOR-HM",
          "name": "Hideous Mutations",
          "type": "melee",
          "default": true,
          "profiles": [
            {
              "name": "",
              "atk": "5",
              "hit": "4+",
              "dmg": "4/5",
              "rules": [
                "Ceaseless",
                "Rending"
              ]
            }
          ]
        }
      ],
      "abilities": [
        {
          "id": "CHAOS-CULT-TOR-A-AT",
          "name": "Accursed Torment",
          "text": "This operative cannot use any weapons that are not on its datacard, or perform the Pick Up Marker, unique or mission actions (excluding Operate Hatch)."
        },
        {
          "id": "CHAOS-CULT-TOR-A-BRU",
          "name": "Brute",
          "text": "Whenever your opponent is selecting a valid target, if this operative has a Conceal order, it cannot use Light terrain for cover.\\nWhile this can allow this operative to be targeted (assuming it’s visible), it doesn’t remove its cover save (if any)."
        },
        {
          "id": "CHAOS-CULT-TOR-A-UR",
          "name": "Unnatural Regeneration",
          "text": "Whenever an attack dice inflicts damage of 3 or more on this operative, roll one D6: on a 5+, subtract 1 from that inflicted damage."
        }
      ],
      "loadouts": [
        {
          "fixed": [
            "CHAOS-CULT-TOR-HM"
          ],
          "choose": []
        }
      ]
    }
  ],
  "ploys": [
    {
      "id": "CHAOS-CULT-S-CONM",
      "name": "Creatures of Nightmare",
      "text": "Whenever determining control of a marker, treat the total APL stat of enemy operatives that contest it as 1 lower if at least one of those enemy operatives is within 2\\" of friendly CHAOS CULT MUTANT or CHAOS CULT TORMENT operatives.\\n\\nNote this isn’t a change to the APL stat, so any changes are cumulative with this.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-CULT-S-EIP",
      "name": "Exaltation In Pain",
      "text": "You can ignore any changes to the Hit stat of friendly CHAOS CULT operatives’ weapons from being injured. Whenever an operative is shooting a friendly CHAOS CULT operative that’s wounded, you can re-roll one of your defence dice.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-CULT-S-FOS",
      "name": "Fervent Onslaught",
      "text": "Friendly CHAOS CULT operatives’ melee weapons have the Accurate 1 weapon rule, or the Accurate 2 weapon rule if that friendly operative is a MUTANT or TORMENT operative.\\n**Accurate 1:** You can retain 1 Attack Die as a normal success without rolling it.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-CULT-S-SA",
      "name": "Sickening Aura",
      "text": "Whenever an enemy operative is within 2\\" of friendly CHAOS CULT MUTANT or CHAOS CULT TORMENT operatives, worsen the Hit stat of that enemy operative’s weapons by 1. This isn’t cumulative with being injured.",
      "kind": "strategy"
    },
    {
      "id": "CHAOS-CULT-T-AM",
      "name": "Abhorrent Mutation",
      "text": "Use this firefight ploy when a friendly CHAOS CULT operative (excluding DARK COMMUNE) is activated.\\nSelect an ACCURSED GIFT for that operative to gain. This is in addition to any ACCURSED GIFTS it already has.\\nEach friendly operative cannot be selected for this ploy more than once per battle, and if that operative turns into a different one (see Mutation faction rule), it still has that ACCURSED GIFT.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-CULT-T-FD",
      "name": "Frenzied Demise",
      "text": "Use this firefight ploy when a friendly CHAOS CULT MUTANT or CHAOS CULT TORMENT operative is incapacitated, before it is removed from the killzone. Inflict D3 damage (or D6 damage instead if that friendly operative is a TORMENT) on one enemy operative visible to and within 2\\" of that friendly operative.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-CULT-T-FF",
      "name": "Faithful Follower",
      "text": "Use this firefight ploy when a friendly CHAOS CULT DARK COMMUNE operative is selected as the valid target of a Shoot action or to fight against during the Fight action.\\n Select one other friendly CHAOS CULT operative (excluding DARK COMMUNE) visible to and within 3\\" of that DARK COMMUNE operative to become the valid target or to be fought against (as appropriate) instead\\n (even if it wouldn’t normally be valid for this).\\n If it’s the Fight action, treat that other operative as being within the fighting operative’s control range for the duration of that action. If it is the Shoot action, that other operative is only in cover or obscured if the original target was.\\n\\n This ploy has no effect if it’s the Shoot action and the ranged weapon has the Blast or Torrent weapon rule.",
      "kind": "firefight"
    },
    {
      "id": "CHAOS-CULT-T-UTD",
      "name": "Unleash The Daemon",
      "text": "Use this firefight ploy during a friendly CHAOS CULT MUTANT or CHAOS CULT TORMENT operative’s activation. During that activation, that operative can perform two Fight actions, and one of them can be free.",
      "kind": "firefight"
    }
  ],
  "equipment": [
    {
      "id": "CHAOS-CULT-BS",
      "name": "Baleful Script",
      "text": "Once per battle STRATEGIC GAMBIT. Change one of your ACCURSED GIFTS. Note that if it is an ACCURSED GIFT an operative has from the Abhorrent Mutation firefight ploy, only that operative benefits from this."
    },
    {
      "id": "CHAOS-CULT-CG",
      "name": "Covert Guises",
      "text": "After revealing this equipment option, roll one D3. As a STRATEGIC GAMBIT in the first turning point, a number of friendly CHAOS CULT DEVOTEE operatives equal to the result that are wholly within your drop zone can immediately perform\\na free Reposition action, but must end that move wholly within 3\\" of your drop zone."
    },
    {
      "id": "CHAOS-CULT-UT",
      "name": "Unholy Talisman",
      "text": "Once per turning point, when an operative is shooting a friendly CHAOS CULT operative, in the Roll Defence Dice step, you can retain one of your normal successes as a critical success instead."
    },
    {
      "id": "CHAOS-CULT-VB",
      "name": "Vile Blessing",
      "text": "Once per battle, when an attack dice inflicts Normal Dmg on a friendly CHAOS CULT operative (excluding DEVOTEE), you can ignore that inflicted damage.\\nIf that friendly operative is a MUTANT or TORMENT operative, you cannot roll for the Unnatural Regeneration rule for that attack dice then decide to use this rule on the same dice – you must use one or the other."
    }
  ],
  "size": 14
}
`;export{e as default};