// ==========================================
// 九年級生物暑輔互動教學平台 - 下冊 CH2 遺傳 正式題庫
// 與 exam_data/down_ch2_data.json 100% 同步（支援本機 file:// 離線開啟）
// ==========================================
window.CHAPTER_DATA_REGISTRY = window.CHAPTER_DATA_REGISTRY || {};
window.CHAPTER_DATA_REGISTRY["down_ch2"] = {
  "chapterId": "down_ch2",
  "chapterTitle": "下冊 CH2 遺傳",
  "version": "20261208_v10",
  "units": [
    {
      "id": "down_ch2_u1",
      "title": "(一) 基因與染色體",
      "focusTitle": "重點整理（一）基因與染色體",
      "focusLines": [
        "I. 基因大小：細胞核 ＞ 染色體 ＞ 等位基因 ＞ DNA",
        "II. 染色體多寡跟生物高低等無關，例如：雞 78 條，人 46 條",
        "III. 同種生物體細胞中染色體數目 {{固定}}",
        "IV. 染色體 ＝ DNA ＋ 蛋白質，基因位在染色體上",
        "V. 形狀大小 {{相同}} 的染色體，稱為 {{同源染色體}}（一條來自父親，一條來自母親）；在 {{相等位置}} 的基因叫等位基因"
      ],
      "questions": [
        {
          "id": "down_ch2_u1_q1",
          "text": "1. 右圖為洋蔥根尖的組織切片。下列何者為箭頭所指的構造？",
          "image": "images/down_ch2/u1_q1_onion_mitosis.jpg",
          "imageCaption": "附圖：洋蔥根尖組織切片（細胞分裂中）",
          "options": [
            {
              "id": "A",
              "text": "(A) 葉綠體",
              "isCorrect": false,
              "feedback": "洋蔥根尖埋在土壤中不見光，細胞內不含葉綠體，且箭頭指的是分裂中拉開的深色條狀構造。"
            },
            {
              "id": "B",
              "text": "(B) 染色體",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 細胞壁",
              "isCorrect": false,
              "feedback": "細胞壁是包覆在植物細胞最外圍的方框構造，箭頭是指細胞中央一絲絲的深色條狀物。"
            },
            {
              "id": "D",
              "text": "(D) 細胞核",
              "isCorrect": false,
              "feedback": "此細胞正在進行細胞分裂，核膜已消失，箭頭直接指向分離中的深色條狀染色體。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "細胞正進行細胞分裂，核膜已消失，箭頭指向深色條狀、正往兩側拉開的染色體。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "洋蔥根尖長在地下照得到陽光，箭頭指向進行光合作用的葉綠體。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "箭頭指向包圍細胞最外層、用來保護細胞形狀的細胞壁。",
              "isCorrect": false
            }
          ],
          "coreNote": "根尖分裂見染色體，根部埋土無葉綠體。",
          "explanation": "洋蔥根尖正在進行細胞分裂，細胞核膜已經消失，中間一絲絲深色、正在往兩邊拉開的條狀構造就是「染色體」。根尖埋在土裡，沒有 (A) 葉綠體喔！"
        },
        {
          "id": "down_ch2_u1_q2",
          "text": "2. 將洋蔥根尖細胞中的基因、染色體及細胞核作一比較，此三者大小關係為何？（90年基測一）",
          "options": [
            {
              "id": "A",
              "text": "(A) 基因＞染色體＞細胞核",
              "isCorrect": false,
              "feedback": "順序顛倒了！基因只是染色體上的一小段 DNA，最小的是基因。"
            },
            {
              "id": "B",
              "text": "(B) 細胞核＞染色體＞基因",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 細胞核＞基因＞染色體",
              "isCorrect": false,
              "feedback": "基因位在染色體上，所以染色體比基因大得多。"
            },
            {
              "id": "D",
              "text": "(D) 染色體＞細胞核＞基因",
              "isCorrect": false,
              "feedback": "染色體收納在細胞核裡面，因此細胞核比染色體大。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "細胞核內裝著許多條染色體，每條染色體上又有許多個基因：細胞核＞染色體＞基因。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "每條染色體只有一個基因，因此基因體積比染色體大。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "染色體包在細胞核外面，因此染色體大於細胞核。",
              "isCorrect": false
            }
          ],
          "coreNote": "房間（細胞核）＞書架（染色體）＞書架一格（基因）。",
          "explanation": "從大到小排一次：房間（細胞核）＞ 書架（染色體）＞ 書架上的某一格（基因），所以是細胞核＞染色體＞基因。"
        },
        {
          "id": "down_ch2_u1_q3",
          "text": "3. 下列關於生物染色體的敘述，何者正確？（97年基測一）",
          "options": [
            {
              "id": "A",
              "text": "(A) 染色體數目愈多，表示生物愈高等",
              "isCorrect": false,
              "feedback": "染色體數目與生物高低等無關，例如雞有 78 條、人類僅 46 條。"
            },
            {
              "id": "B",
              "text": "(B) 每一條染色體上通常只有一個基因",
              "isCorrect": false,
              "feedback": "每一條染色體上通常含有「許多個」控制不同性狀的基因。"
            },
            {
              "id": "C",
              "text": "(C) 所有細胞內的染色體都是成對染色體",
              "isCorrect": false,
              "feedback": "只有體細胞的染色體成對（雙套），配子（精子、卵子）的染色體不成對（單套）。"
            },
            {
              "id": "D",
              "text": "(D) 同種生物通常會有固定的染色體數目",
              "isCorrect": true,
              "feedback": ""
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "同種生物的體細胞通常具有固定數目的染色體（如人類皆為 46 條）。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "生物愈高等染色體數目一定愈多，人類比雞擁有更多條染色體。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "精子與卵子內的染色體也全部成對存在。",
              "isCorrect": false
            }
          ],
          "coreNote": "同種生物染色體數固定，與高低等無關、配子不成對。",
          "explanation": "陷阱破解：(A) 雞有 78 條、人只有 46 條，數目多不代表比較高等；(B) 一條染色體上有「很多個」基因；(C) 精子、卵子裡的染色體是「不成對（單套）」的，只有體細胞才成對。"
        },
        {
          "id": "down_ch2_u1_q4",
          "text": "4. 圖中有二對染色體，a、b、c、d、e、f 代表基因位置。在正常狀況下，下列敘述何者正確？",
          "image": "images/down_ch2/u1_q4_chromosomes_abcdef.jpg",
          "imageCaption": "附圖：二對同源染色體（甲、乙、丙、丁）與基因位置 a～f",
          "options": [
            {
              "id": "A",
              "text": "(A) 甲、丙為同源染色體",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "B",
              "text": "(B) 乙、丁皆來自於父親",
              "isCorrect": false,
              "feedback": "乙和丁是一對同源染色體，必定一條來自父親、一條來自母親，不可能皆來自父親。"
            },
            {
              "id": "C",
              "text": "(C) a、e 為控制同一性狀的一對基因",
              "isCorrect": false,
              "feedback": "a 在甲上、e 在乙上，甲乙並非同源染色體，a 的等位基因應在丙相同位置的 c。"
            },
            {
              "id": "D",
              "text": "(D) c、d 為控制同一性狀的一對基因",
              "isCorrect": false,
              "feedback": "c 和 d 位在同一條染色體丙的不同高度上，不是成對等位基因。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "同源染色體形狀大小相同（甲配丙、乙配丁），一條來自父、一條來自母，相同位置才是等位基因。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "同一條染色體上的兩個基因（如 c、d）互為控制同一性狀的等位基因。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "一對同源染色體可同時由父親提供兩條。",
              "isCorrect": false
            }
          ],
          "coreNote": "形狀大小相同是同源染色體（一父一母），相對位置才是等位基因。",
          "explanation": "看形狀大小找好朋友！甲和丙一樣長，是「同源染色體」，它們相同高度上的 a 和 c 才是控制同一性狀的等位基因。(B) 同源染色體（乙、丁）一定是一條來自爸爸、一條來自媽媽，不可能都來自爸爸。"
        },
        {
          "id": "down_ch2_u1_q5",
          "text": "5. 下列有關基因的敘述，何者錯誤？",
          "options": [
            {
              "id": "A",
              "text": "(A) 基因位於染色體上",
              "isCorrect": false,
              "feedback": "此敘述正確！本題要找「錯誤」的敘述。"
            },
            {
              "id": "B",
              "text": "(B) 人的基因是由 DNA 所構成",
              "isCorrect": false,
              "feedback": "此敘述正確！基因是染色體上具特定功能的 DNA 片段。"
            },
            {
              "id": "C",
              "text": "(C) 一條染色體上通常只有一個基因",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "D",
              "text": "(D) 通常一種性狀由成對的基因控制",
              "isCorrect": false,
              "feedback": "此敘述正確！體細胞內控制單基因性狀的等位基因通常成對存在。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "一條染色體上含有「許多個」基因，並非只有一個。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "基因並不在染色體上，而是漂浮在細胞質中。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "人類的基因完全不含 DNA 成分。",
              "isCorrect": false
            }
          ],
          "coreNote": "一條染色體上有很多個基因（不是只有 1 個）。",
          "explanation": "跟第 3 題一樣的必考陷阱！一條染色體像一長串珠子，上面有「許多個」控制不同性狀的基因，絕對不是只有一個。"
        },
        {
          "id": "down_ch2_u1_q6",
          "text": "6. 以 T 及 t 分別代表控制種子顏色的顯性及隱性遺傳因子，以 R 及 r 分別代表控制花朵顏色的顯性及隱性遺傳因子。已知某植物控制此兩種性狀的遺傳因子位在同一對同源染色體上，若此植物的種子顏色是隱性性狀、花朵顏色是顯性性狀，其中一條同源染色體如附圖所示，則另一條同源染色體的示意圖應為下列何者？（109年會考補考）",
          "image": "images/down_ch2/u1_q6_homologous_pair.png",
          "imageCaption": "附圖：題目所給同源染色體（上 t、下 r）與選項 (A)～(D) 示意圖",
          "options": [
            {
              "id": "A",
              "text": "(A) 如附圖 (A)（上位置 t、下位置 R）",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "B",
              "text": "(B) 如附圖 (B)（上位置 t、下位置 r）",
              "isCorrect": false,
              "feedback": "配成 tt、rr，花朵顏色會變成隱性（rr），不符合題意「花朵顏色是顯性性狀」。"
            },
            {
              "id": "C",
              "text": "(C) 如附圖 (C)（上位置 t、下位置 T）",
              "isCorrect": false,
              "feedback": "下方位置應是控制花朵顏色的 R/r，不可放控制種子顏色的 T。"
            },
            {
              "id": "D",
              "text": "(D) 如附圖 (D)（上位置 T、下位置 R）",
              "isCorrect": false,
              "feedback": "配成 Tt、Rr，種子顏色會變成顯性（Tt），不符合題意「種子顏色是隱性性狀」。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "種子隱性須為 tt、花朵顯性須含 R；已知一條有 t、r，故另一條相同位置必為 t、R。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "只要兩條染色體的字母完全一模一樣（都是 t、r）就是顯性性狀。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "等位基因可以隨意放在同源染色體的不同高度位置上。",
              "isCorrect": false
            }
          ],
          "coreNote": "隱性必 tt、顯性須有 R；已知 t、r，對面補 t、R。",
          "explanation": "先看表現型推基因型：種子顏色是隱性 → 基因型一定是 tt；花朵顏色是顯性 → 基因型是 RR 或 Rr。題目給的一條染色體上面有 t 和 r，所以另一條同源染色體的相同位置必須補上 t 和 R，才湊得出 tt 和 Rr！"
        },
        {
          "id": "down_ch2_u1_q7",
          "text": "7. 同一個人的五官如眼睛、耳朵、鼻子，皆為體細胞所構成的器官，具有不同的外形。下列關於這些不同器官的體細胞，其基因的組成是否相同之敘述，何者正確？（97年基測一）",
          "options": [
            {
              "id": "A",
              "text": "(A) 相同，這些體細胞都是由受精卵經減數分裂所產生",
              "isCorrect": false,
              "feedback": "體細胞的增殖是經由「細胞分裂」，減數分裂是產生生殖細胞（精子或卵子）。"
            },
            {
              "id": "B",
              "text": "(B) 相同，這些體細胞都是由受精卵經細胞分裂所產生",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 不相同，這些體細胞是由不同的細胞分化而來",
              "isCorrect": false,
              "feedback": "細胞分化只會改變開啟表現的基因，並不會改變細胞核內原本的基因組成。"
            },
            {
              "id": "D",
              "text": "(D) 不相同，這些體細胞的性狀不同，基因組成也不相同",
              "isCorrect": false,
              "feedback": "同一人所有體細胞皆源於同一顆受精卵的細胞分裂，基因組成相同。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "同一個人的全身體細胞皆由同一顆受精卵經「細胞分裂」產生，基因組成完全相同。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "受精卵經由「減數分裂」發育成眼睛、耳朵和鼻子等體細胞。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "器官外形不同，代表裡面的體細胞基因組成完全不同。",
              "isCorrect": false
            }
          ],
          "coreNote": "同一人所有體細胞都由受精卵經細胞分裂而來，基因組成相同。",
          "explanation": "眼睛、耳朵、鼻子都是我們全身的「體細胞」，全都是由同一顆受精卵經過「細胞分裂」複製出來的，所以裡面的 DNA 基因組成一模一樣，只是不同部位開啟了不同的功能而已。"
        }
      ]
    },
    {
      "id": "down_ch2_u2",
      "title": "(二) 孟德爾遺傳學法則",
      "focusTitle": "重點整理（二）孟德爾遺傳學法則",
      "focusLines": [
        "豌豆雜交實驗：親代純品系高莖(TT) × 矮莖(tt) → 第一子代全為高莖(Tt) → 第二子代 3 高莖：1 矮莖（TT：2Tt：tt）",
        "1. 結論：",
        "   I. {{一對}} 遺傳因子（等位基因），控制一性狀（表現的特徵）",
        "   II. 有顯性和隱性之分：",
        "      • 顯性（英文字母 {{大}} 寫）：第一子代就出現",
        "      • 隱性（英文字母 {{小}} 寫）：第一子代隱藏起來，第二子代才出現",
        "2. 基因型與表現型：",
        "   • 基因型：英文表示（TT、Tt、tt）",
        "   • 表現型：表現出來的型式（高莖、矮莖）"
      ],
      "focusTable": {
        "caption": "Tt × Tt 棋盤方格法（第二子代）",
        "headers": [
          "×",
          "T",
          "t"
        ],
        "rows": [
          [
            "T",
            "TT（高莖）",
            "Tt（高莖）"
          ],
          [
            "t",
            "Tt（高莖）",
            "tt（矮莖）"
          ]
        ]
      },
      "focusLinesAfter": [
        "3. 常見交配比例：",
        "   • TT × Tt、TT × tt、TT × TT ＝ 表現型 100% 高莖",
        "   • Tt × Tt ＝ 表現型 3 高莖：1 矮莖，3 種基因型 TT：Tt：tt ＝ 1：2：1",
        "   • Tt × tt ＝ 表現型 1 高莖：1 矮莖，2 種基因型 Tt：tt ＝ 1：1",
        "4. 純品系：兩個英文字母相同（TT 或 tt）；矮莖（隱性）必為純品系"
      ],
      "questions": [
        {
          "id": "down_ch2_u2_q1",
          "text": "1. 已知某植物的種子顏色是由一對等位基因所控制，黃色為顯性，綠色為隱性。小霖記錄了四組親代的表現型並預測其子代可能出現的表現型，整理成附表。在不考慮突變的情況下，表中哪一組子代的預測最不合理？（106年會考）",
          "table": {
            "caption": "附表：四組親代表現型與預測子代表現型",
            "headers": [
              "組別",
              "親代表現型",
              "子代表現型"
            ],
            "rows": [
              [
                "甲",
                "黃色 × 黃色",
                "綠色"
              ],
              [
                "乙",
                "綠色 × 綠色",
                "黃色"
              ],
              [
                "丙",
                "黃色 × 綠色",
                "綠色"
              ],
              [
                "丁",
                "綠色 × 黃色",
                "黃色"
              ]
            ]
          },
          "options": [
            {
              "id": "A",
              "text": "(A) 甲",
              "isCorrect": false,
              "feedback": "若甲組親代皆為 Yy（黃色），仍可能生出 yy（綠色）子代，預測合理。"
            },
            {
              "id": "B",
              "text": "(B) 乙",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 丙",
              "isCorrect": false,
              "feedback": "若丙組黃色親代為 Yy，與綠色 yy 雜交可生出 yy（綠色）子代，預測合理。"
            },
            {
              "id": "D",
              "text": "(D) 丁",
              "isCorrect": false,
              "feedback": "綠色（yy）與黃色（YY 或 Yy）雜交必定可生出 Yy（黃色）子代，預測合理。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "綠色為隱性（yy），兩株綠色（yy × yy）不含任何顯性基因 Y，絕不可能生出黃色子代。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "黃色（顯性）× 黃色（顯性）絕對不可能生出綠色子代。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "黃色 × 綠色雜交時，子代只能出現黃色而不會出現綠色。",
              "isCorrect": false
            }
          ],
          "coreNote": "隱性 × 隱性（yy × yy）只能生隱性，絕不會無中生有出現顯性。",
          "explanation": "黃色顯性（Y）、綠色隱性（y）。隱性綠色親代基因型只能是 yy，兩個 yy × yy 頂多只能生出 yy（綠色），在沒有突變的情況下，絕對不可能「無中生有」生出顯性的黃色！"
        },
        {
          "id": "down_ch2_u2_q2",
          "text": "2. 已知豌豆的高莖基因（T）對矮莖基因（t）是顯性。小明將高莖豌豆和矮莖豌豆雜交後，子代中高莖與矮莖的比例為 64：61。根據此結果，下列敘述何者正確？",
          "options": [
            {
              "id": "A",
              "text": "(A) 實驗中，子代高莖豌豆的基因型是 TT",
              "isCorrect": false,
              "feedback": "因為親代一方為矮莖（tt），子代必從矮莖親代得到一個 t，故子代高莖必為 Tt。"
            },
            {
              "id": "B",
              "text": "(B) 實驗中，子代矮莖豌豆的基因型是 Tt",
              "isCorrect": false,
              "feedback": "矮莖是隱性性狀，基因型必為 tt。"
            },
            {
              "id": "C",
              "text": "(C) 子代的高莖豌豆再互相交配，所得應均為高莖",
              "isCorrect": false,
              "feedback": "子代高莖皆為 Tt，Tt × Tt 互交會生出約 1/4 的矮莖（tt）。"
            },
            {
              "id": "D",
              "text": "(D) 子代的矮莖豌豆再互相交配，所得應均為矮莖",
              "isCorrect": true,
              "feedback": ""
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "64：61 約為 1：1，代表親代為 Tt × tt，子代高莖全為 Tt、矮莖全為 tt，tt × tt 必全為矮莖。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "子代高莖與矮莖比例 1：1 代表親代為 TT × tt。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "只要兩株高莖豌豆互相交配，後代一定 100% 是高莖。",
              "isCorrect": false
            }
          ],
          "coreNote": "高：矮 ≈ 1：1 → 親代 Tt × tt；隱性矮莖（tt）互交 100% 矮莖。",
          "explanation": "64：61 幾乎就是 1：1！代表親代是 Tt × tt，生出來的高莖子代全部都是 Tt（所以再互交會生出矮莖，C 錯）；矮莖子代全部都是 tt，兩個 tt 互交當然 100% 都是矮莖！"
        },
        {
          "id": "down_ch2_u2_q3",
          "text": "3. 假設某種植物花朵顏色的性狀是由一對遺傳因子（等位基因）控制，R 為顯性，r 為隱性。有甲、乙兩株此種植物，只知甲植株的基因型是 Rr，今用乙植株的花粉來使甲植株受精，產生了 1020 株子代，其中 509 株為隱性性狀。根據遺傳的法則判斷在此受精作用中，精細胞中所含控制花朵顏色的遺傳因子最可能為何？（101年基測）",
          "options": [
            {
              "id": "A",
              "text": "(A) R",
              "isCorrect": false,
              "feedback": "若乙提供 R，與甲（Rr）受精後子代皆為顯性（RR 或 Rr），不會有半數隱性。"
            },
            {
              "id": "B",
              "text": "(B) r",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) rr",
              "isCorrect": false,
              "feedback": "精細胞是生殖細胞（配子），減數分裂後只含單套（一個）遺傳因子 r，不是成對的 rr！"
            },
            {
              "id": "D",
              "text": "(D) R 或 r",
              "isCorrect": false,
              "feedback": "若乙也是 Rr，子代隱性比例應約為 1/4（約 255 株），而非約 1/2（509 株）。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "509/1020 ≈ 1/2 隱性，代表 Rr × rr，乙為 rr；且精細胞只含單個遺傳因子 r。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "乙植株的基因型是 rr，因此它的精細胞內也含有成對的 rr。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "子代有一半為隱性代表甲、乙兩株的基因型皆為 Rr。",
              "isCorrect": false
            }
          ],
          "coreNote": "隱性占 1/2 → 乙為 rr，且配子（精細胞）只含單個 r。",
          "explanation": "1020 株裡面有 509 株隱性，比例剛好是一半（1：1）。已知甲是 Rr，要生出一半 rr，乙植株就必須是 rr，所以乙製造的精細胞裡面全都是 r。"
        },
        {
          "id": "down_ch2_u2_q4",
          "text": "4. 關於生物學家以及他們對生物學的貢獻，下列何者錯誤？（93年基測二）",
          "options": [
            {
              "id": "A",
              "text": "(A) 林奈制定了二名法，為物種命名",
              "isCorrect": false,
              "feedback": "此敘述正確！林奈建立二名法。本題要選「錯誤」者。"
            },
            {
              "id": "B",
              "text": "(B) 孟德爾研究豌豆雜交，歸納出遺傳法則",
              "isCorrect": false,
              "feedback": "此敘述正確！孟德爾被譽為遺傳學之父。"
            },
            {
              "id": "C",
              "text": "(C) 達爾文在環球航海後發表有關演化的天擇說",
              "isCorrect": false,
              "feedback": "此敘述正確！達爾文發表《物種起源》提出天擇說。"
            },
            {
              "id": "D",
              "text": "(D) 莫根用自製顯微鏡看見軟木塞薄片是由小格子所構成",
              "isCorrect": true,
              "feedback": ""
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "用自製顯微鏡觀察軟木塞薄片並命名「細胞」的是虎克，不是莫根。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "二名法是達爾文所制定的。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "天擇說是由孟德爾進行豌豆實驗時發表的。",
              "isCorrect": false
            }
          ],
          "coreNote": "軟木塞見細胞是「虎克」，果蠅基因在染色體是「莫根」。",
          "explanation": "跨冊送分題！用自製顯微鏡看到軟木塞小格子、命名「細胞」的是「虎克」；莫根則是研究果蠅發現基因在染色體上的科學家。"
        },
        {
          "id": "down_ch2_u2_q5",
          "text": "5. 斑點蛾的翅膀顏色由一對等位基因所控制，深色為顯性（B），淺色為隱性（b）。附圖為某地區在甲、乙、丙和丁時期深色蛾和淺色蛾所占的比例。若每個時期皆有三種基因型的斑點蛾，則在各個時期此三種基因型斑點蛾的數量關係，下列推論何者最合理？（110年會考）",
          "image": "images/down_ch2/u2_q5_peppered_moth.jpg",
          "imageCaption": "附圖：甲～丁時期深色蛾與淺色蛾所占比例長條圖",
          "options": [
            {
              "id": "A",
              "text": "(A) 甲：BB＋Bb＞bb",
              "isCorrect": false,
              "feedback": "甲時期深色蛾（BB＋Bb）僅占 10%，淺色蛾（bb）占 90%，應為 BB＋Bb＜bb。"
            },
            {
              "id": "B",
              "text": "(B) 乙：BB＋Bb＝bb",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 丙：BB＝Bb＝bb",
              "isCorrect": false,
              "feedback": "丙時期僅知深色（BB＋Bb）＝淺色（bb）＝50%，不可能三者相等（BB＋Bb 須等於 bb）。"
            },
            {
              "id": "D",
              "text": "(D) 丁：BB＜Bb＝bb",
              "isCorrect": false,
              "feedback": "丁時期深色蛾占 90%、淺色蛾僅 10%，無法推論 BB＜Bb＝bb。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "深色蛾包含 BB＋Bb，淺色蛾為 bb；乙時期兩者各占 50%，故 BB＋Bb＝bb。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "深色蛾只包含 BB，淺色蛾包含 Bb＋bb。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "甲時期深色蛾所占比例高於淺色蛾。",
              "isCorrect": false
            }
          ],
          "coreNote": "深色＝BB＋Bb、淺色＝bb；乙時期各 50% → BB＋Bb＝bb。",
          "explanation": "看圖說話：乙和丙時期，深色蛾（BB＋Bb）和淺色蛾（bb）各占 50%，所以數量關係一定是 BB＋Bb＝bb。(A) 甲時期深色只有 10%，應該是 BB＋Bb＜bb 才對。"
        },
        {
          "id": "down_ch2_u2_q6",
          "text": "6. 若某動物的黑白毛色僅由一對遺傳因子控制，黑色為顯性的特徵、白色為隱性的特徵。斌斌以黑棋代表顯性遺傳因子、白棋代表隱性遺傳因子，進行毛色遺傳的模擬實驗，於甲、乙兩個袋子皆放入 50 顆黑棋與 50 顆白棋混勻，再分別從兩袋各隨機抽出一顆棋子配對並記錄結果，接著各自放回原袋中混勻，反覆進行 100 次配對。關於結果紀錄中，毛色為黑、毛色為白的子代數量，最可能依序為何？（115年會考）",
          "options": [
            {
              "id": "A",
              "text": "(A) 49、51",
              "isCorrect": false,
              "feedback": "約 1：1 對應的是 Aa × aa（一袋半黑半白、一袋全白），非兩袋皆半黑半白。"
            },
            {
              "id": "B",
              "text": "(B) 78、22",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 26、74",
              "isCorrect": false,
              "feedback": "顯性（黑）與隱性（白）理論比是 3：1，不是 1：3！"
            },
            {
              "id": "D",
              "text": "(D) 100、0",
              "isCorrect": false,
              "feedback": "兩袋皆有白棋，抽到「白＋白」的機率是 1/4，不可能完全沒有白色子代。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "兩袋皆 50 黑 50 白相當於 Aa × Aa，顯性（黑）：隱性（白）理論比 3：1（約 75：25）。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "每次抽出一顆黑棋與白棋機率相等，故黑毛與白毛子代比例必接近 1：1。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "只有抽到「黑＋黑」才算黑毛，因此黑毛只占約 1/4。",
              "isCorrect": false
            }
          ],
          "coreNote": "兩袋半黑半白＝Aa × Aa → 黑：白 ≈ 3：1（最接近 75：25）。",
          "explanation": "甲、乙兩袋各有 50 黑 50 白，代表親代都能產生 1/2 顯性、1/2 隱性配子，這就是標準的「Aa × Aa」棋盤方格！理論上顯性（黑）：隱性（白）＝ 3：1，100 次裡最接近 75：25 的就是 (B) 78、22。"
        },
        {
          "id": "down_ch2_u2_q7",
          "text": "7. 老師選用基因型皆為 Aa 的雄、雌長翅果蠅進行交配，並要求學生觀察 1000 隻第一子代果蠅的表現型與數量。已知小坪僅觀察到 4 隻長翅果蠅及 6 隻短翅果蠅後，就直接推測其結果如附表。老師在小坪的紀錄本寫下：「理論上子代數量不太可能出現這樣的比例。」根據上述資訊，老師寫下該評語是因為理論上第一子代預測比例較可能為何？（113年會考）",
          "table": {
            "caption": "附表：小坪推測的第一子代果蠅數量",
            "headers": [
              "表現型",
              "第一子代數量"
            ],
            "rows": [
              [
                "長翅",
                "400"
              ],
              [
                "短翅",
                "600"
              ]
            ]
          },
          "options": [
            {
              "id": "A",
              "text": "(A) 應全為長翅",
              "isCorrect": false,
              "feedback": "Aa × Aa 仍會產生 1/4 基因型為 aa 的短翅子代。"
            },
            {
              "id": "B",
              "text": "(B) 應全為短翅",
              "isCorrect": false,
              "feedback": "長翅為顯性（A），Aa × Aa 有 3/4 會表現長翅。"
            },
            {
              "id": "C",
              "text": "(C) 長翅與短翅的比例應約為 1：3",
              "isCorrect": false,
              "feedback": "長翅是顯性（AA、Aa 共占 3/4），短翅才是隱性（aa 占 1/4），比例顛倒了。"
            },
            {
              "id": "D",
              "text": "(D) 長翅與短翅的比例應約為 3：1",
              "isCorrect": true,
              "feedback": ""
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "Aa（長翅）× Aa（長翅）大樣本（1000 隻）理論表現型比為長翅：短翅＝3：1（約 750：250）。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "親代都是長翅，因此子代必定 100% 全為長翅。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "只要觀察 10 隻的結果放大 100 倍，就一定符合遺傳理論比例。",
              "isCorrect": false
            }
          ],
          "coreNote": "Aa × Aa 大樣本表現型必趨近顯性 3：隱性 1。",
          "explanation": "親代都是 Aa，理論上大量繁殖（1000 隻）的比例應該是「顯性（長翅）：隱性（短翅）＝ 3：1」。小坪只抓 10 隻就下結論，樣本數太少會產生很大的隨機誤差！"
        }
      ]
    },
    {
      "id": "down_ch2_u3",
      "title": "(三) 人類的遺傳",
      "focusTitle": "重點整理（三）人類的遺傳",
      "focusLines": [
        "人類體細胞染色體（共 23 對／46 條）：{{22}} 對 {{體}} 染色體、{{1}} 對 {{性}} 染色體",
        "• 性別在配子結合那一瞬間就決定了（生男生女是由爸爸決定；X 染色體較 Y 染色體長）",
        "• 生男（XY）：X 來自母親，Y 來自父親；生女（XX）：父母各提供一個 X",
        "1. 性狀：",
        "   • 由一對基因控制：單基因遺傳，例如 ABO 血型",
        "   • ＞1 對以上基因控制：多基因遺傳，例如身高、膚色、體重等"
      ],
      "focusTables": [
        {
          "caption": "2. ABO 血型遺傳對照表",
          "headers": [
            "表現型",
            "基因型"
          ],
          "rows": [
            [
              "A 型",
              "IᴬIᴬ、Iᴬi"
            ],
            [
              "B 型",
              "IᴮIᴮ、Iᴮi"
            ],
            [
              "O 型",
              "ii（隱性）"
            ],
            [
              "AB 型",
              "IᴬIᴮ"
            ]
          ]
        },
        {
          "caption": "3. 人類性別遺傳（生男生女機率各 1/2）",
          "headers": [
            "卵子（1 種）＼ 精子（2 種）",
            "精子：22＋X",
            "精子：22＋Y"
          ],
          "rows": [
            [
              "卵子：22＋X",
              "44＋XX（女）",
              "44＋XY（男）"
            ]
          ]
        }
      ],
      "questions": [
        {
          "id": "down_ch2_u3_q1",
          "text": "1. 宜靜和大雄結婚後，生了二個女兒，如今再度懷孕。有關胎兒性別的敘述，下列何者正確？（90年基測二）",
          "options": [
            {
              "id": "A",
              "text": "(A) 胎兒的性別由 Y 染色體決定",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "B",
              "text": "(B) 受精卵隨機發育成男或女的胎兒",
              "isCorrect": false,
              "feedback": "受精卵形成瞬間（XX 或 XY）性別就已經確定，不是後來才隨機發育。"
            },
            {
              "id": "C",
              "text": "(C) 胎兒的性別是出生時決定的",
              "isCorrect": false,
              "feedback": "性別在精子與卵子結合（受精）的瞬間就決定了。"
            },
            {
              "id": "D",
              "text": "(D) 這一胎生兒子的機率是 1/4",
              "isCorrect": false,
              "feedback": "每一胎皆為獨立事件，與前面生過幾個女兒無關，生男機率仍是 1/2。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "受精瞬間由精子是否帶 Y 染色體決定性別，且每胎獨立，生男生女永遠是 1/2。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "前面生了兩個女兒，第三胎生兒子的機率會變成 1/4 或 3/4。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "受精卵原本沒有性別，等到出生那一刻才決定男女。",
              "isCorrect": false
            }
          ],
          "coreNote": "每胎生男生女獨立各 1/2，由受精時精子給 X 或 Y 決定。",
          "explanation": "前面生幾個女兒都跟下一胎無關，每次懷孕都是獨立事件，生男生女機率永遠是 1/2！性別在「精子與卵結合那一瞬間」就由爸爸給 X 還是 Y 決定了。"
        },
        {
          "id": "down_ch2_u3_q2",
          "text": "2. 某一性狀由體染色體上的一對等位基因所控制，A 為顯性，a 為隱性。今有一對夫妻此性狀的基因型皆為 Aa，在不考慮突變的情況下，他們小孩的此種性狀可能會有幾種表現型？（107年會考）",
          "options": [
            {
              "id": "A",
              "text": "(A) 1",
              "isCorrect": false,
              "feedback": "Aa × Aa 既會生出顯性（AA、Aa），也會生出隱性（aa），不只 1 種表現型。"
            },
            {
              "id": "B",
              "text": "(B) 2",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 3",
              "isCorrect": false,
              "feedback": "注意題目問的是「表現型」，不是「基因型」！基因型有 3 種（AA、Aa、aa），但表現型只有 2 種。"
            },
            {
              "id": "D",
              "text": "(D) 4",
              "isCorrect": false,
              "feedback": "棋盤方格雖有 4 格，但表現型僅有顯性與隱性 2 種。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "Aa × Aa 基因型有 AA、Aa、aa 共 3 種，但表現型只有「顯性」與「隱性」2 種。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "基因型有幾種，表現型就一定有幾種。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "棋盤方格有 4 格，所以表現型必有 4 種。",
              "isCorrect": false
            }
          ],
          "coreNote": "Aa × Aa：3 種基因型（AA、Aa、aa），但只有 2 種表現型！",
          "explanation": "題目問的是「表現型」有幾種，不是問基因型喔！Aa × Aa 生出的基因型有 AA、Aa、aa 三種，但表現型只有「顯性」和「隱性」2 種！"
        },
        {
          "id": "down_ch2_u3_q3",
          "text": "3. 有一對夫婦以繁殖動物為業，他們有一對血統純正的狗，第一胎生了 2 隻公的，第二胎生了 2 隻母的，若第三胎也是 2 隻（非同卵雙生），則這兩隻狗寶寶為一公一母的機率有多少？（90年基測題本二）",
          "options": [
            {
              "id": "A",
              "text": "(A) 100%",
              "isCorrect": false,
              "feedback": "第三胎兩隻各自獨立，仍可能生出公公或母母。"
            },
            {
              "id": "B",
              "text": "(B) 75%",
              "isCorrect": false,
              "feedback": "4 種等機率組合中只有 2 種為一公一母，不是 3 種。"
            },
            {
              "id": "C",
              "text": "(C) 50%",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "D",
              "text": "(D) 25%",
              "isCorrect": false,
              "feedback": "「一公一母」包含「先公後母」與「先母後公」2 種，機率為 2/4＝50%，不是 1/4！"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "兩隻非同卵雙生共有「公公、公母、母公、母母」4 種等機率組合，一公一母占 2/4＝50%。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "一公一母只算 1 種組合，所以機率為 1/4＝25%。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "前兩胎已生公公和母母，所以第三胎必為一公一母。",
              "isCorrect": false
            }
          ],
          "coreNote": "兩胎組合（公公、公母、母公、母母），一公一母占 2/4＝50%。",
          "explanation": "跟前面生幾隻公母都無關！第三胎兩隻（非同卵雙生）各自獨立，所有可能組合有「公公、公母、母公、母母」4 種，其中「一公一母」占了 2 種（公母＋母公），所以機率是 2/4 ＝ 50%！別誤選 25% 喔。"
        },
        {
          "id": "down_ch2_u3_q4",
          "text": "4. 甲、乙、丙、丁四個家庭的遺傳關係，如附圖所示。圖中 □ 代表男性，○ 代表女性，空白者表示有美人尖的特徵，塗黑者表示無美人尖的特徵。若基因型為 RR 或 Rr 會表現出有美人尖，基因型為 rr 會表現出無美人尖，在不考慮突變的情況下，則下列哪一家庭中母親的基因型必定為 Rr？（100年基測二）",
          "image": "images/down_ch2/u3_q4_widow_peak_pedigree.jpg",
          "imageCaption": "附圖：甲～丁四家庭美人尖遺傳譜系圖（空白＝有美人尖、塗黑＝無美人尖）",
          "options": [
            {
              "id": "A",
              "text": "(A) 甲",
              "isCorrect": false,
              "feedback": "甲家庭母親是塗黑（無美人尖），基因型必定是 rr。"
            },
            {
              "id": "B",
              "text": "(B) 乙",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 丙",
              "isCorrect": false,
              "feedback": "丙家庭父母與子女皆為空白（有美人尖），母親可能是 RR 或 Rr，無法確定。"
            },
            {
              "id": "D",
              "text": "(D) 丁",
              "isCorrect": false,
              "feedback": "丁家庭母親是空白（有美人尖）、父親塗黑（rr），子女皆空白，母親可能是 RR 或 Rr。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "找「顯性父母生出隱性子代」：乙家庭父母皆空白（有美人尖），卻生出塗黑女兒（rr），故母親必為 Rr。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "甲家庭母親塗黑，所以她的基因型必定是 Rr。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "只要生出空白子女，母親基因型就一定是 Rr。",
              "isCorrect": false
            }
          ],
          "coreNote": "空白父母生塗黑子女（無中生有）→ 雙親必皆為 Rr！",
          "explanation": "找「無中生有」的家庭！乙家庭爸爸、媽媽都有美人尖（顯性），卻生出沒有美人尖（rr）的塗黑女兒，代表爸爸和媽媽各偷藏了一個隱性基因 r，所以乙家庭母親必定是 Rr。"
        },
        {
          "id": "down_ch2_u3_q5",
          "text": "5. 在正常狀況下，下列有關人類性別與染色體組合的敘述，何者正確？（97年基測二）",
          "options": [
            {
              "id": "A",
              "text": "(A) 卵子的染色體只有一種組合為 22（條）＋X",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "B",
              "text": "(B) 精子的染色體只有一種組合為 22（條）＋X",
              "isCorrect": false,
              "feedback": "男性性染色體為 XY，可產生 22＋X 與 22＋Y 兩種精子。"
            },
            {
              "id": "C",
              "text": "(C) 男性的皮膚細胞內染色體組合為 44（條）＋XX",
              "isCorrect": false,
              "feedback": "男性體細胞（如皮膚細胞）染色體組合應為 44（條）＋XY。"
            },
            {
              "id": "D",
              "text": "(D) 女性的皮膚細胞內染色體組合為 44（條）＋XY",
              "isCorrect": false,
              "feedback": "女性體細胞（如皮膚細胞）染色體組合應為 44（條）＋XX。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "女性體細胞為 44＋XX，減數分裂產生的卵子只有 1 種組合：22（條）＋X。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "男性體細胞是 44＋XX，女性體細胞是 44＋XY。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "精子跟卵子一樣只有 22＋X 一種組合。",
              "isCorrect": false
            }
          ],
          "coreNote": "配子單套：卵 22＋X（1 種）、精 22＋X 或 Y（2 種）；體細胞女 44＋XX、男 44＋XY。",
          "explanation": "陷阱看仔細：生殖細胞（精子、卵子）染色體不成對，寫「22 條＋X」；體細胞（皮膚細胞）成對，女生寫「44 條＋XX」、男生寫「44 條＋XY」。"
        },
        {
          "id": "down_ch2_u3_q6",
          "text": "6. 假設控制雞冠形狀的某一對基因中，玫瑰冠對單冠為顯性，以 R 表示顯性基因，r 表示隱性基因。在某研究中，一隻玫瑰冠公雞甲分別與三隻母雞乙、丙、丁交配後，生下的三群小雞中，每群都任意選擇一隻小雞，記錄性狀，如附圖所示。在不考慮突變的情況下，由此圖推測親代的基因型，下列哪一親代的基因型仍無法確定？",
          "image": "images/down_ch2/u3_q6_rooster_comb.jpg",
          "imageCaption": "附圖：玫瑰冠公雞甲與三隻母雞乙、丙、丁交配產生小雞之雞冠紀錄",
          "options": [
            {
              "id": "A",
              "text": "(A) 甲",
              "isCorrect": false,
              "feedback": "甲（玫瑰冠）與丁生出單冠小雞（rr），可確定甲必帶有 r，基因型為 Rr。"
            },
            {
              "id": "B",
              "text": "(B) 乙",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 丙",
              "isCorrect": false,
              "feedback": "母雞丙本身表現單冠（隱性），基因型直接確定為 rr。"
            },
            {
              "id": "D",
              "text": "(D) 丁",
              "isCorrect": false,
              "feedback": "母雞丁（玫瑰冠）與甲生出單冠小雞（rr），可確定丁必為 Rr。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "由甲×丁生出單冠（rr）推得甲＝Rr、丁＝Rr；丙本身單冠＝rr；乙（玫瑰冠）配甲生玫瑰冠，乙可為 RR 或 Rr。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "只要母雞是玫瑰冠，基因型就一定是 RR。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "單冠母雞丙的基因型可能是 Rr 或 rr。",
              "isCorrect": false
            }
          ],
          "coreNote": "從隱性單冠（rr）反推：甲＝Rr、丁＝Rr、丙＝rr，唯乙（RR 或 Rr）無法確定。",
          "explanation": "從「單冠小雞（rr）」反推：公雞甲跟母雞丁生出單冠小雞（rr），代表甲和丁都有 r，所以甲＝Rr、丁＝Rr；母雞丙本身是單冠，所以丙＝rr。唯獨母雞乙（玫瑰冠）跟甲（Rr）只看一隻玫瑰冠小雞，乙可能是 RR 也可能是 Rr，無法確定！"
        },
        {
          "id": "down_ch2_u3_q7",
          "text": "7. 已知人類酒窩有無的性狀是由一對基因控制，有酒窩是顯性（F），沒有酒窩是隱性（f）。小玲有酒窩，她的丈夫沒有酒窩，他們生了兩個孩子皆有酒窩。在不考慮突變的情況下，下列推論何者最合理？",
          "options": [
            {
              "id": "A",
              "text": "(A) 兩個孩子的基因型必定分別為 FF 和 Ff",
              "isCorrect": false,
              "feedback": "丈夫是 ff，每個孩子都必從爸爸得到 f，不可能出現 FF！"
            },
            {
              "id": "B",
              "text": "(B) 兩個孩子必定都有遺傳到小玲的 F 基因",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 若小玲再度懷孕，此胎兒也必定有 F 基因",
              "isCorrect": false,
              "feedback": "小玲可能是 Ff，若為 Ff 則下一胎仍有 1/2 機率生出沒有酒窩（ff）的胎兒。"
            },
            {
              "id": "D",
              "text": "(D) 小玲的基因型必定為 FF，其丈夫的基因型為 ff",
              "isCorrect": false,
              "feedback": "只生兩個有酒窩的孩子不能排除小玲為 Ff 的可能。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "丈夫為 ff 只能提供 f，兩孩子皆有酒窩（必為 Ff），故顯性基因 F 必定來自小玲。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "連生兩個有酒窩孩子，就能確定小玲一定是 FF。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "兩個有酒窩孩子都可以從父母各得到一個 F 成為 FF。",
              "isCorrect": false
            }
          ],
          "coreNote": "夫 ff 只給 f → 有酒窩孩子必 Ff（F 必來自母），但母仍可能 FF 或 Ff。",
          "explanation": "丈夫沒酒窩（ff），生出的兩個孩子都有酒窩，代表孩子一定從爸爸那裡拿到 f，從媽媽小玲那裡拿到 F（所以孩子基因型都是 Ff）。但小玲可能是 FF 或 Ff，萬一小玲是 Ff，下一胎還是有 1/2 機率生出沒酒窩的孩子喔！"
        },
        {
          "id": "down_ch2_u3_q8",
          "text": "8. 右圖為一個孕婦做羊膜穿刺檢查後，得到胎兒的染色體圖，由此圖推論，下列敘述何者正確？（94年基測一）",
          "image": "images/down_ch2/u3_q8_human_karyotype.png",
          "imageCaption": "附圖：胎兒 23 對染色體核型圖（第 23 對標示 XX）",
          "options": [
            {
              "id": "A",
              "text": "(A) 胎兒是男性",
              "isCorrect": false,
              "feedback": "右下角第 23 對性染色體為等長的 XX，胎兒應為女性。"
            },
            {
              "id": "B",
              "text": "(B) 胎兒有 23 對體染色體",
              "isCorrect": false,
              "feedback": "23 對染色體中包含 22 對體染色體與 1 對性染色體。"
            },
            {
              "id": "C",
              "text": "(C) 胎兒性別由第 21 對染色體決定",
              "isCorrect": false,
              "feedback": "胎兒性別是由第 23 對「性染色體」決定。"
            },
            {
              "id": "D",
              "text": "(D) 胎兒染色體中有 1 對為性染色體",
              "isCorrect": true,
              "feedback": ""
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "人類 23 對染色體＝22 對體染色體＋1 對性染色體，且圖中第 23 對為 XX（女性）。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "性染色體為 XX 代表胎兒是男性。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "人類全身 23 對染色體全部都叫做體染色體。",
              "isCorrect": false
            }
          ],
          "coreNote": "人類 23 對＝22 對體染色體＋1 對性染色體；XX 是女、XY 是男。",
          "explanation": "看右下角第 23 對性染色體寫著「XX」，代表這是一位女寶寶！人類 23 對染色體中，第 1～22 對是體染色體，第 23 對（1 對）是性染色體。"
        },
        {
          "id": "down_ch2_u3_q9",
          "text": "9. 假設人的單、雙眼皮是由一對基因所控制，單眼皮是隱性性狀。小玫原本是單眼皮，因為開刀變成了雙眼皮，之後和天生是雙眼皮的小慕結婚，生了一個單眼皮的女兒。在不考慮突變的情況下，下一胎是雙眼皮的機率是多少？",
          "options": [
            {
              "id": "A",
              "text": "(A) 0",
              "isCorrect": false,
              "feedback": "小慕帶有顯性基因 A，仍有機會傳給下一胎表現雙眼皮。"
            },
            {
              "id": "B",
              "text": "(B) 1/2",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 3/4",
              "isCorrect": false,
              "feedback": "開刀不會改變小玫原本單眼皮（aa）的基因型，並非 Aa × Aa！"
            },
            {
              "id": "D",
              "text": "(D) 1",
              "isCorrect": false,
              "feedback": "小慕是 Aa，與小玫（aa）結婚，下一胎仍有 1/2 機率為單眼皮（aa）。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "整型不改基因！小玫仍為 aa；生出單眼皮女兒（aa）推得小慕為 Aa；Aa × aa 生雙眼皮機率為 1/2。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "小玫開刀變雙眼皮後，基因型也會跟著變成 Aa。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "天生雙眼皮的小慕基因型必定為 AA。",
              "isCorrect": false
            }
          ],
          "coreNote": "整型不改變基因！小玫 aa × 小慕 Aa → 下一胎雙眼皮機率 1/2。",
          "explanation": "整型手術不會改變基因！小玫天生單眼皮，基因型就是 aa；小慕天生雙眼皮，但生出了單眼皮女兒（aa），代表小慕是 Aa。Aa × aa 下一胎生雙眼皮（Aa）的機率是 1/2。"
        },
        {
          "id": "down_ch2_u3_q10",
          "text": "10. 某科學家進行豚鼠體毛長度的遺傳研究，設計四組豚鼠的交配實驗，其親代性狀與所生子代的性狀及數目，如下表所示。在不考慮突變的情況下，若豚鼠體毛長度是由一對基因控制，以 A 代表顯性，a 代表隱性，由表中數據判斷各組親代雌豚鼠的基因型，下列敘述何者正確？",
          "table": {
            "caption": "附表：四組豚鼠交配實驗之親代性狀與子代數目",
            "headers": [
              "組別",
              "親代（雌）",
              "親代（雄）",
              "子代短毛（隻）",
              "子代長毛（隻）"
            ],
            "rows": [
              [
                "甲",
                "短毛",
                "短毛",
                "34",
                "11"
              ],
              [
                "乙",
                "長毛",
                "長毛",
                "0",
                "42"
              ],
              [
                "丙",
                "長毛",
                "短毛",
                "26",
                "24"
              ],
              [
                "丁",
                "短毛",
                "長毛",
                "51",
                "0"
              ]
            ]
          },
          "options": [
            {
              "id": "A",
              "text": "(A) 甲組的雌豚鼠可能為 AA",
              "isCorrect": false,
              "feedback": "甲組短毛×短毛生出長毛（aa）子代，故親代雙親必皆為 Aa，不可能為 AA。"
            },
            {
              "id": "B",
              "text": "(B) 乙組的雌豚鼠可能為 AA",
              "isCorrect": false,
              "feedback": "長毛為隱性（aa），乙組雌豚鼠必為 aa。"
            },
            {
              "id": "C",
              "text": "(C) 丙組的雌豚鼠可能為 Aa",
              "isCorrect": false,
              "feedback": "丙組雌豚鼠表現長毛（隱性），基因型必為 aa（雄豚鼠才是 Aa）。"
            },
            {
              "id": "D",
              "text": "(D) 丁組的雌豚鼠可能為 AA",
              "isCorrect": true,
              "feedback": ""
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "由甲組 34 短：11 長（≈3：1）知短毛顯性（A）、長毛隱性（a）；丁組短毛雌 × 長毛雄全生 51 隻短毛，故雌可能為 AA。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "長毛是顯性性狀，短毛是隱性性狀。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "甲組短毛雌豚鼠只要是短毛就可能是 AA。",
              "isCorrect": false
            }
          ],
          "coreNote": "甲組無中生有（34短：11長）→ 短毛顯性；丁組 51 全短 → 雌可能 AA。",
          "explanation": "先從甲組「短毛 × 短毛」生出「34 短：11 長（約 3：1）」判斷：短毛是顯性（A），長毛是隱性（a），且甲組親代都是 Aa（所以 A 錯）。丁組「短毛雌 × 長毛雄（aa）」生出 51 隻全短毛，代表雌豚鼠基因型很可能是 AA（D 正確）。"
        },
        {
          "id": "down_ch2_u3_q11",
          "text": "11. 下列有關人類「性染色體」的敘述何者正確？（92年基測二）",
          "options": [
            {
              "id": "A",
              "text": "(A) Y 染色體比 X 染色體長",
              "isCorrect": false,
              "feedback": "相反！X 染色體比 Y 染色體長得多。"
            },
            {
              "id": "B",
              "text": "(B) 男性個體的 X 染色體來自母親",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 性染色體的組合為 XY 者為女性",
              "isCorrect": false,
              "feedback": "XY 為男性，XX 才是女性。"
            },
            {
              "id": "D",
              "text": "(D) 女性可能產生兩種含不同性染色體的卵",
              "isCorrect": false,
              "feedback": "女性性染色體為 XX，只能產生含 X 的單一種卵子。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "男性為 XY，Y 必來自父親，故 X 必來自母親；且 X 比 Y 長。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "Y 染色體比 X 染色體更長，攜帶更多基因。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "女性可同時產生帶 X 與帶 Y 兩種卵子。",
              "isCorrect": false
            }
          ],
          "coreNote": "男性 XY：Y 來自父、X 來自母；X 比 Y 長。",
          "explanation": "男生性染色體是 XY，其中 Y 只能來自爸爸，所以 X 一定來自媽媽！而且 X 染色體比 Y 染色體長很多喔。"
        },
        {
          "id": "down_ch2_u3_q12",
          "text": "12. 已知捲舌、美人尖、拇指彎曲和酒窩皆為顯性性狀，小明記錄家人的性狀表現如下表所示，若下表有錯誤，則錯誤出現在哪一個性狀紀錄？（96年基測一）",
          "table": {
            "caption": "附表：小明一家四口顯性性狀紀錄表（√ 表示有該顯性性狀、× 表示無）",
            "headers": [
              "家人 ＼ 性狀",
              "捲舌",
              "美人尖",
              "拇指彎曲",
              "酒窩"
            ],
            "rows": [
              [
                "父",
                "√",
                "√",
                "√",
                "×"
              ],
              [
                "母",
                "√",
                "√",
                "×",
                "×"
              ],
              [
                "小明",
                "×",
                "√",
                "×",
                "√"
              ],
              [
                "妹妹",
                "×",
                "×",
                "×",
                "√"
              ]
            ]
          },
          "options": [
            {
              "id": "A",
              "text": "(A) 捲舌",
              "isCorrect": false,
              "feedback": "父母皆為顯性（√），若皆為雜合子（Aa × Aa）可生出隱性（×）子女，合理。"
            },
            {
              "id": "B",
              "text": "(B) 美人尖",
              "isCorrect": false,
              "feedback": "父母皆為顯性（Aa × Aa），可生出有（√）或無（×）美人尖子女，合理。"
            },
            {
              "id": "C",
              "text": "(C) 拇指彎曲",
              "isCorrect": false,
              "feedback": "父 √（Aa）× 母 ×（aa）可生出 ×（aa）子女，合理。"
            },
            {
              "id": "D",
              "text": "(D) 酒窩",
              "isCorrect": true,
              "feedback": ""
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "父母在「酒窩」皆為 ×（隱性 ff × ff），絕不可能生出有酒窩 √（顯性）的孩子。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "父母都是 √（顯性）就不可能生出 ×（隱性）的小孩。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "只要其中一方家長是 √，子女就必須全部都是 √。",
              "isCorrect": false
            }
          ],
          "coreNote": "父母皆隱性（× ×）卻生出顯性子女（√）→ 不合理！",
          "explanation": "父母在「酒窩」這一欄都是 ×（隱性，代表基因型都是 ff），兩個 ff × ff 絕對生不出有酒窩（√，顯性）的小明和妹妹，所以酒窩紀錄一定錯了！"
        },
        {
          "id": "down_ch2_u3_q13",
          "text": "13. 已知人體某種性狀有顯、隱性的差別，且其遺傳方式符合孟德爾的遺傳法則。針對此性狀，阿泰觀察祖父、父親、母親、自己、弟弟和妹妹後，做成紀錄如附表所示。若不考慮突變的情況，下列哪一人控制此性狀的基因型無法從此表推定？（102年基測）",
          "table": {
            "caption": "附表：阿泰家族六人顯隱性性狀紀錄表",
            "headers": [
              "觀察對象",
              "祖父",
              "父親",
              "母親",
              "阿泰",
              "弟弟",
              "妹妹"
            ],
            "rows": [
              [
                "性狀",
                "顯性",
                "顯性",
                "隱性",
                "顯性",
                "隱性",
                "顯性"
              ]
            ]
          },
          "options": [
            {
              "id": "A",
              "text": "(A) 祖父",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "B",
              "text": "(B) 父親",
              "isCorrect": false,
              "feedback": "父親為顯性卻生出隱性弟弟（aa），故父親必定為 Aa。"
            },
            {
              "id": "C",
              "text": "(C) 阿泰",
              "isCorrect": false,
              "feedback": "母親為隱性（aa），阿泰為顯性且必拿母親一個 a，故阿泰必為 Aa。"
            },
            {
              "id": "D",
              "text": "(D) 妹妹",
              "isCorrect": false,
              "feedback": "母親為隱性（aa），妹妹為顯性且必拿母親一個 a，故妹妹必為 Aa。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "母＝aa、弟＝aa → 父、阿泰、妹皆可確定為 Aa；唯祖父為顯性且未附祖母資料，可為 AA 或 Aa。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "阿泰與妹妹表現顯性，因此無法確定他們是否帶有隱性基因 a。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "父親表現顯性，所以父親的基因型無法確定。",
              "isCorrect": false
            }
          ],
          "coreNote": "母 aa、弟 aa → 父親、阿泰、妹妹皆必 Aa，僅祖父可 AA 或 Aa。",
          "explanation": "母親和弟弟都是隱性（aa），父親是顯性卻生出隱性弟弟，所以父親必定是 Aa；阿泰和妹妹都是顯性，但從母親那裡一定會拿到一個 a，所以兩人也都是 Aa。只有祖父（顯性）可能是 AA 或 Aa，無法推定。"
        },
        {
          "id": "down_ch2_u3_q14",
          "text": "14. 人類的 ABO 血型是由一對遺傳因子控制，而控制此血型的遺傳因子有 Iᴬ、Iᴮ 和 i 三種型式，其中 Iᴬ 和 Iᴮ 是顯性，i 是隱性，血型和基因型的關係如表(一)所示。表(二)為甲～丁四組父母的血型配對，在不考慮突變的情況下，則表(二)中的何種組別不可能生下 O 型血型的子女？（111年會考）",
          "table": {
            "caption": "表(二)：甲～丁四組父母的血型配對",
            "headers": [
              "組別 ＼ 雙親",
              "父",
              "母"
            ],
            "rows": [
              [
                "甲",
                "A",
                "A"
              ],
              [
                "乙",
                "A",
                "B"
              ],
              [
                "丙",
                "O",
                "AB"
              ],
              [
                "丁",
                "O",
                "O"
              ]
            ],
            "note": "表(一) 血型與基因型對照：A 型（IᴬIᴬ 或 Iᴬi）、B 型（IᴮIᴮ 或 Iᴮi）、AB 型（IᴬIᴮ）、O 型（ii）"
          },
          "options": [
            {
              "id": "A",
              "text": "(A) 甲",
              "isCorrect": false,
              "feedback": "甲組若父母皆為 Iᴬi，有 1/4 機率生出 O 型（ii）子女。"
            },
            {
              "id": "B",
              "text": "(B) 乙",
              "isCorrect": false,
              "feedback": "乙組若父 Iᴬi、母 Iᴮi，有 1/4 機率生出 O 型（ii）子女。"
            },
            {
              "id": "C",
              "text": "(C) 丙",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "D",
              "text": "(D) 丁",
              "isCorrect": false,
              "feedback": "丁組父母皆為 ii，子女 100% 都是 O 型（ii）。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "O 型為 ii 須父母各給一個 i；丙組母親為 AB 型（IᴬIᴮ）完全沒有 i，絕不可能生出 O 型子女。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "只要父母一方是 O 型，就一定有機會生出 O 型子女。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "A 型與 B 型結婚只能生出 AB 型子女。",
              "isCorrect": false
            }
          ],
          "coreNote": "AB 型（IᴬIᴮ）不含 i → 絕不可能生出 O 型（ii）小孩！",
          "explanation": "O 型血型的基因型是 ii，必須爸爸、媽媽「每個人都至少給一個 i」才生得出來！丙組媽媽是 AB 型（基因型 IᴬIᴮ），身上完全沒有 i 基因，所以絕對生不出 O 型小孩。"
        },
        {
          "id": "down_ch2_u3_q15",
          "text": "15. 小新體細胞進行分裂時，複製後的性染色體如下圖所示，甲、乙各為其中一條染色體，則下列敘述何者錯誤？（94年基測題本一）",
          "image": "images/down_ch2/u3_q15_sex_chromosomes.jpg",
          "imageCaption": "附圖：小新體細胞複製後的性染色體（甲較長、乙較短）",
          "options": [
            {
              "id": "A",
              "text": "(A) 甲、乙為同源染色體",
              "isCorrect": false,
              "feedback": "X 與 Y 是決定性別的一對特殊同源染色體。本題要找「錯誤」敘述。"
            },
            {
              "id": "B",
              "text": "(B) 甲來自母親的遺傳，而乙來自父親",
              "isCorrect": false,
              "feedback": "甲較長是 X（來自母親），乙較短是 Y（來自父親），此敘述正確。"
            },
            {
              "id": "C",
              "text": "(C) 小新的口腔表皮細胞缺乏甲、乙染色體",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "D",
              "text": "(D) 小新的精子不會同時具有甲、乙染色體",
              "isCorrect": false,
              "feedback": "減數分裂時同源染色體分離，精子只會含甲（X）或乙（Y）其中一條，此敘述正確。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "性染色體存在於全身所有「體細胞」（包含口腔表皮細胞）中，並非只存在生殖器官！",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "較短的乙是 X 染色體，較長的甲是 Y 染色體。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "精細胞裡面會同時帶有 X 和 Y 兩條染色體。",
              "isCorrect": false
            }
          ],
          "coreNote": "全身體細胞（口腔表皮等）皆含性染色體；長 X 來自母、短 Y 來自父。",
          "explanation": "甲比較長是 X 染色體（來自媽媽），乙比較短是 Y 染色體（來自爸爸），兩者合稱「性染色體」（也是一對特別的同源染色體）。(C) 口腔表皮細胞屬於「體細胞」，裡面當然也有這對性染色體！"
        },
        {
          "id": "down_ch2_u3_q16",
          "text": "16. 軟骨發育不全症是體染色體中 FGFR3 基因發生突變所造成，患者具有身材矮小、四肢短小變形等特徵，若親代只有其中一方為患者，子代就會有 50% 以上的罹病率。已知阿佑因發生突變而患有軟骨發育不全症，但其父母皆未患病，若以 F 代表突變的 FGFR3 遺傳因子，f 代表正常的 FGFR3 遺傳因子，則關於阿佑父母基因型的推論，下列何者最合理？（112年會考）",
          "options": [
            {
              "id": "A",
              "text": "(A) 父：Ff、母：Ff",
              "isCorrect": false,
              "feedback": "突變基因 F 為顯性，若父母是 Ff 則父母本身就會患病，與題意「父母皆未患病」不符。"
            },
            {
              "id": "B",
              "text": "(B) 父：Ff、母：ff",
              "isCorrect": false,
              "feedback": "若父為 Ff，則父親本身會表現此顯性遺傳疾病。"
            },
            {
              "id": "C",
              "text": "(C) 父：FF、母：FF",
              "isCorrect": false,
              "feedback": "FF 代表帶有兩個顯性致病基因，父母一定會患病。"
            },
            {
              "id": "D",
              "text": "(D) 父：ff、母：ff",
              "isCorrect": true,
              "feedback": ""
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "單方患病即有 50% 以上罹病率 → F 為顯性致病基因；父母皆未患病必全無 F，皆為 ff。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "遺傳疾病一定都是隱性，因此正常父母應皆為 Ff。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "只要子女患病，父母至少有一方必定帶有 F 基因。",
              "isCorrect": false
            }
          ],
          "coreNote": "單方患病子代 ≥50% 罹病 → 顯性遺傳病（F）；正常父母必皆為 ff。",
          "explanation": "題目說「只要一方患病，子代就有 50% 以上罹病率」，代表突變基因 F 是「顯性」！阿佑的爸爸、媽媽都沒生病，表示兩人身上完全沒有顯性致病基因 F，基因型都是 ff，阿佑是因為自己發生基因突變才患病的。"
        },
        {
          "id": "down_ch2_u3_q17",
          "text": "17. 小鼠性別決定機制與人類相同，但視覺僅能看見黃、藍和灰色。若將人類感光色素基因成功轉殖至許多小鼠受精卵的 X 染色體之特定位置，則由此發育的小鼠可分辨紅綠燈的顏色，關於上述成功轉殖的這群小鼠，下列推論何者最合理？（108年會考）",
          "options": [
            {
              "id": "A",
              "text": "(A) 屬於親代行無性生殖所產生的子代",
              "isCorrect": false,
              "feedback": "受精卵由精子和卵子結合形成，屬於有性生殖。"
            },
            {
              "id": "B",
              "text": "(B) 若為雄性則其所產生的精子皆具此基因",
              "isCorrect": false,
              "feedback": "雄性（XY）產生的精子一半帶 X（有此基因）、一半帶 Y（無此基因）。"
            },
            {
              "id": "C",
              "text": "(C) 全身的體細胞皆具有人類感光色素基因",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "D",
              "text": "(D) 互相繁殖出的下一子代皆無法分辨紅綠色",
              "isCorrect": false,
              "feedback": "基因轉殖在受精卵的 X 染色體上，可隨生殖細胞遺傳給下一代。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "轉殖於受精卵的基因會隨「細胞分裂」複製到全身每一個體細胞中。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "感光色素基因只會出現在眼睛細胞，其他體細胞完全沒有。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "雄性小鼠產生的每顆精子都同時具有 X 染色體與此基因。",
              "isCorrect": false
            }
          ],
          "coreNote": "受精卵轉殖基因 → 經細胞分裂，全身體細胞皆含該基因。",
          "explanation": "受精卵經過一次次的「細胞分裂」發育成完整個體，所以全身每一個體細胞都會複製到這段轉殖進去的感光色素基因。(B) 雄性小鼠（XY）有一半精子帶 Y 染色體，就不含此基因。"
        }
      ]
    },
    {
      "id": "down_ch2_u4",
      "title": "(四) 性聯遺傳",
      "focusTitle": "重點整理（四）性聯遺傳（X 染色體上的隱性遺傳疾病補充）",
      "focusLines": [
        "常見例子：紅綠色盲、血友病（致病隱性基因 X' 位於 X 染色體上，Y 染色體上無對應基因）"
      ],
      "focusTable": {
        "caption": "性聯遺傳 5 大親代配對與子代患病結果（設 X 為正常、X' 為隱性致病基因）",
        "headers": [
          "配對類型",
          "親代基因型",
          "♂ 兒子結果",
          "♀ 女兒結果"
        ],
        "rows": [
          [
            "1. 母有病 × 父無病",
            "X'X' × XY",
            "{{全患病}} (X'Y)",
            "{{全帶因}} (X'X)"
          ],
          [
            "2. 母無病(純) × 父有病",
            "XX × X'Y",
            "{{全正常}} (XY)",
            "{{全帶因}} (X'X)"
          ],
          [
            "3. 母帶因 × 父無病",
            "X'X × XY",
            "{{1/2患病}} (X'Y、XY)",
            "{{全無病}} (XX、X'X)"
          ],
          [
            "4. 母帶因 × 父有病",
            "X'X × X'Y",
            "{{1/2患病}} (X'Y、XY)",
            "{{1/2患病}} (X'X'、X'X)"
          ],
          [
            "5. 母有病 × 父有病",
            "X'X' × X'Y",
            "{{全患病}} (X'Y)",
            "{{全患病}} (X'X')"
          ]
        ]
      },
      "focusLinesAfter": [
        "註：男性(XY)只要帶 1 個隱性致病基因即發病，患者遠多於女性(XX)；男性致病 X 必來自母親、只傳給女兒。"
      ],
      "questions": [
        {
          "id": "down_ch2_u4_q1",
          "text": "1. 已知一隱性等位基因位於 X 染色體上。某對夫妻透過遺傳諮詢得知，在沒有突變的情況下，兩人將來所生的子女中，女兒必帶有此隱性基因，但兒子必無。根據諮詢的結果，推測此對夫妻的家族中，下列哪兩人的 X 染色體一定沒有此隱性等位基因？（105年會考）",
          "options": [
            {
              "id": "A",
              "text": "(A) 夫及他的父親",
              "isCorrect": false,
              "feedback": "女兒必帶有此隱性基因且妻無，代表「夫」的 X 染色體一定帶有此隱性基因。"
            },
            {
              "id": "B",
              "text": "(B) 夫及他的母親",
              "isCorrect": false,
              "feedback": "夫的 X 必帶有此隱性基因，且夫的 X 來自他的母親，故母子皆有。"
            },
            {
              "id": "C",
              "text": "(C) 妻及她的父親",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "D",
              "text": "(D) 妻及她的母親",
              "isCorrect": false,
              "feedback": "妻的母親可能是帶因者（X'X），把正常的 X 傳給了妻，無法斷定妻的母親沒有。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "兒子必無 → 妻為 XX（無隱性）；妻的一條 X 來自其父親，故妻及妻的父親必皆無此隱性基因。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "兒子必無此基因代表丈夫身上沒有此基因。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "女兒必帶此基因代表妻子身上兩條 X 都是隱性基因。",
              "isCorrect": false
            }
          ],
          "coreNote": "兒子必無 → 妻（XX）無；妻的 X 之一必來自父 → 妻的父親也無。",
          "explanation": "這題超愛考！兒子（XY）的 X 一定來自媽媽，題目說「兒子必無此隱性基因」，代表「妻」的兩條 X 都沒有此隱性基因；女兒（XX）的一條 X 來自爸爸，題目說「女兒必帶有此隱性基因」，代表「夫」的 X 一定帶有此隱性基因。再往上一代推：妻沒有此隱性基因，表示妻從父親那裡拿到的 X 也一定沒有（若妻的父親有，就一定會傳給妻！）。"
        },
        {
          "id": "down_ch2_u4_q2",
          "text": "2. 紅綠色盲基因為位於 X 染色體上的隱性基因，而 Y 染色體上無此對偶基因。故女生需有二個隱性基因才會成為色盲，而男生只要 X 染色體有此色盲基因就會罹患色盲。若一男孩的雙親均非紅綠色盲患者，但檢驗證實他患有紅綠色盲，則此基因最可能遺傳自下列何者？",
          "options": [
            {
              "id": "A",
              "text": "(A) 母親",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "B",
              "text": "(B) 父親",
              "isCorrect": false,
              "feedback": "男孩從父親那裡拿到的是 Y 染色體，而非 X 染色體。"
            },
            {
              "id": "C",
              "text": "(C) 父親與母親皆有可能",
              "isCorrect": false,
              "feedback": "男孩的 X 染色體只能來自母親，不可能來自父親。"
            },
            {
              "id": "D",
              "text": "(D) 無紅綠色盲的祖父",
              "isCorrect": false,
              "feedback": "祖父傳給父親的是 Y 染色體，且祖父本身也無色盲基因。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "色盲男孩為 X'Y，Y 來自父親，故帶色盲基因的 X' 必定來自帶因母親（XX'）。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "男孩的 X 染色體是由父親提供。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "色盲基因位於 Y 染色體上，由父傳子。",
              "isCorrect": false
            }
          ],
          "coreNote": "男性性聯遺傳致病 X' 必定來自母親（父只給 Y）。",
          "explanation": "色盲男孩的性染色體是 XᵃY，Y 來自爸爸，所以帶有色盲基因的 Xᵃ 一定是媽媽給的（媽媽是正常帶因者 XᴬXᵃ）。"
        },
        {
          "id": "down_ch2_u4_q3",
          "text": "3. 若王先生的 X 染色體上具有某一隱性等位基因，在不考慮突變的情況下，則其子女的哪種細胞也必定都有此隱性等位基因？（103年會考）",
          "options": [
            {
              "id": "A",
              "text": "(A) 兒子的精細胞",
              "isCorrect": false,
              "feedback": "王先生傳給兒子的是 Y 染色體，兒子根本沒拿到王先生的 X。"
            },
            {
              "id": "B",
              "text": "(B) 女兒的卵細胞",
              "isCorrect": false,
              "feedback": "女兒產生卵細胞時減數分裂會將兩條 X 分開，僅一半的卵細胞含此基因。"
            },
            {
              "id": "C",
              "text": "(C) 兒子的肌肉細胞",
              "isCorrect": false,
              "feedback": "王先生只傳 Y 給兒子，兒子的所有細胞都不會拿到王先生的 X。"
            },
            {
              "id": "D",
              "text": "(D) 女兒的肌肉細胞",
              "isCorrect": true,
              "feedback": ""
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "爸爸的 X 必傳給女兒且不傳兒子；女兒全身體細胞（肌肉細胞）必含此 X，但卵細胞僅半數有。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "爸爸的 X 會同時傳給兒子和女兒。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "女兒的每一顆卵細胞都保有成對的兩條 X 染色體。",
              "isCorrect": false
            }
          ],
          "coreNote": "父的 X 必傳女、不傳子；女兒體細胞 100% 有、卵細胞 50% 有。",
          "explanation": "王先生的性染色體是 XᵃY，他生女兒時一定會把這條 Xᵃ 傳給女兒，所以女兒全身所有的體細胞（如肌肉細胞）都必定帶有此基因！而女兒製造卵細胞時減數分裂會分開，只有一半卵子會拿到這條 Xᵃ。"
        }
      ]
    },
    {
      "id": "down_ch2_u5",
      "title": "(五) 突變、疾病與生物技術",
      "focusTitle": "重點整理（五）突變、疾病與生物技術",
      "focusLines": [
        "1. 突變：",
        "   I. 發生原因：自然發生（機率極低）、化學物質（防腐劑、染劑）、物理因子（輻射線、紫外線）、病毒",
        "   II. 通常有害，少數有利（例如農業育種）",
        "2. 遺傳性疾病：因基因上的缺陷導致的疾病。",
        "   • 常見疾病區分：愛滋病、白化症、蠶豆症、B型肝炎、地中海貧血症、流行性感冒、唐氏症、血友病、紅綠色盲",
        "   • 屬於遺傳性疾病（6 種）：{{白化症}}、{{蠶豆症}}、{{地中海貧血症}}、{{唐氏症}}、{{血友病}}、{{紅綠色盲}}",
        "   • 非遺傳性（病毒傳染 3 種）：{{愛滋病}}、{{B型肝炎}}、{{流行性感冒}}",
        "3. 近親不得通婚：避免遺傳性疾病發生機率提高（非增加突變）",
        "4. 基因轉殖：取細胞核裡的基因來做操作",
        "5. 複製動物：性狀像提供細胞核者，無配子結合（屬無性生殖）",
        "註：體細胞突變不會遺傳給子代，生殖細胞突變才可能遺傳給下一代。"
      ],
      "questions": [
        {
          "id": "down_ch2_u5_q1",
          "text": "1. 下列哪一種疾病不是遺傳性的疾病？（93年基測一）",
          "options": [
            {
              "id": "A",
              "text": "(A) 血友病",
              "isCorrect": false,
              "feedback": "血友病是 X 染色體上的性聯隱性遺傳疾病。"
            },
            {
              "id": "B",
              "text": "(B) 蠶豆症",
              "isCorrect": false,
              "feedback": "蠶豆症是 X 染色體上的性聯遺傳疾病。"
            },
            {
              "id": "C",
              "text": "(C) B型肝炎",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "D",
              "text": "(D) 地中海貧血症",
              "isCorrect": false,
              "feedback": "地中海貧血症是體染色體隱性遺傳疾病。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "B 型肝炎是由病毒感染引起的傳染病，不是基因缺陷造成的遺傳疾病。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "血友病與蠶豆症都是被細菌傳染的疾病。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "只要母嬰垂直感染的病毒疾病就屬於遺傳性疾病。",
              "isCorrect": false
            }
          ],
          "coreNote": "B 型肝炎、愛滋病、流感是病毒傳染病，非遺傳性疾病。",
          "explanation": "B 型肝炎是「B 型肝炎病毒」傳染引起的傳染病，不是基因缺陷造成的遺傳性疾病；血友病、蠶豆症、地中海貧血症都是遺傳性疾病。"
        },
        {
          "id": "down_ch2_u5_q2",
          "text": "2. 生物技術中利用基因選殖的方式，將一段胰島素基因插入酵母菌內，透過酵母菌繁殖以大量生產人類胰島素，用來造福糖尿病患者。根據下圖的細胞模式圖，何處可取出製造胰島素的基因？（96年基測二）",
          "image": "images/down_ch2/u5_q2_animal_cell.jpg",
          "imageCaption": "附圖：動物細胞模式圖（甲、乙、丙、丁）",
          "options": [
            {
              "id": "A",
              "text": "(A) 甲",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "B",
              "text": "(B) 乙",
              "isCorrect": false,
              "feedback": "乙是粒線體（進行呼吸作用產生能量），人類胰島素基因位於細胞核甲中。"
            },
            {
              "id": "C",
              "text": "(C) 丙",
              "isCorrect": false,
              "feedback": "丙是高基氏體，並非儲存胰島素基因的場所。"
            },
            {
              "id": "D",
              "text": "(D) 丁",
              "isCorrect": false,
              "feedback": "丁是細胞質，真核細胞的染色體與基因主要位於細胞核甲中。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "基因位在細胞核的染色體上；圖中甲為細胞核、乙為粒線體、丙為高基氏體、丁為細胞質。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "製造胰島素的基因儲存在粒線體（乙）裡面。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "人體的基因自由散落在細胞質（丁）中。",
              "isCorrect": false
            }
          ],
          "coreNote": "基因轉殖取基因 → 找細胞核（圖中甲）。",
          "explanation": "遺傳物質（DNA／基因）藏在「細胞核」裡！圖中甲是細胞核、乙是粒線體、丙是高基氏體、丁是細胞質，所以要從甲取出胰島素基因。"
        },
        {
          "id": "down_ch2_u5_q3",
          "text": "3. 下列有關突變的敘述，何者錯誤？（93年基測一）",
          "options": [
            {
              "id": "A",
              "text": "(A) 自然突變產生的機率極低",
              "isCorrect": false,
              "feedback": "此敘述正確！本題要找「錯誤」的敘述。"
            },
            {
              "id": "B",
              "text": "(B) 突變對個體而言都是有害的",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) X 光、紫外線會增加基因的突變機率",
              "isCorrect": false,
              "feedback": "此敘述正確！X 光與紫外線屬於物理誘變因子。"
            },
            {
              "id": "D",
              "text": "(D) 防腐劑、漂白劑可能造成基因的突變",
              "isCorrect": false,
              "feedback": "此敘述正確！防腐劑與漂白劑等屬於化學誘變因子。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "突變「大多數」有害，但仍有「少數有利」（如農業育種），絕非「都是」有害。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "紫外線與 X 光完全不會影響 DNA 突變率。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "自然界中完全不會發生自然突變。",
              "isCorrect": false
            }
          ],
          "coreNote": "突變多半有害，但少數有利（切忌選「都是有害」）。",
          "explanation": "大部分突變確實對個體有害，但「少數突變是有利的」（例如農業上利用有利突變培育出更甜、抗病的新品種），不能說「都是」有害的。"
        },
        {
          "id": "down_ch2_u5_q4",
          "text": "4. 我國法律規定：「表兄妹不能結婚」。依生物知識判斷，下列何者為其目的？（92年基測一）",
          "options": [
            {
              "id": "A",
              "text": "(A) 避免造成不孕",
              "isCorrect": false,
              "feedback": "近親通婚並非為了避免不孕，而是避免隱性遺傳疾病表現。"
            },
            {
              "id": "B",
              "text": "(B) 避免親屬關係的混亂",
              "isCorrect": false,
              "feedback": "這是倫理層面，題目問的是「依生物知識判斷」。"
            },
            {
              "id": "C",
              "text": "(C) 減少基因發生突變的機率",
              "isCorrect": false,
              "feedback": "超級陷阱！近親結婚不會增加基因突變機率，而是提高帶相同隱性致病基因配對的機率。"
            },
            {
              "id": "D",
              "text": "(D) 減少遺傳性疾病發生的機會",
              "isCorrect": true,
              "feedback": ""
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "近親血緣相近、帶有相同隱性致病基因機率高，禁婚可減少遺傳性疾病發生的機會（非減少突變）。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "近親結婚會使 DNA 突變機率大幅提高。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "表兄妹結婚會導致無法產生受精卵。",
              "isCorrect": false
            }
          ],
          "coreNote": "禁近親通婚：減少「遺傳性疾病」機率，非減少突變！",
          "explanation": "近親（如表兄妹）因為血緣相近，身上帶有「相同隱性致病基因」的機率比一般人高出許多，結婚生子容易讓隱性遺傳疾病表現出來。注意：近親結婚不會增加「突變」機率！"
        },
        {
          "id": "down_ch2_u5_q5",
          "text": "5. 人類從大豆野生種（Glycine soja）培育出黃豆、毛豆及黑豆等經濟作物。附表為這三類作物的部分介紹，根據上述及表中的資料推測，下列敘述何者最合理？（109年會考補考）",
          "table": {
            "caption": "附表：黃豆、毛豆、黑豆比較表",
            "headers": [
              "項目 ＼ 作物名稱",
              "黃豆",
              "毛豆",
              "黑豆"
            ],
            "rows": [
              [
                "物種名稱",
                "大豆 (Glycine max)",
                "大豆 (Glycine max)",
                "大豆 (Glycine max)"
              ],
              [
                "種皮顏色",
                "黃色",
                "綠色",
                "黑色"
              ],
              [
                "特性",
                "種子蛋白質含量高",
                "種子大甜度高",
                "種皮含深色色素"
              ],
              [
                "常見用途",
                "豆腐原料",
                "新鮮煮食",
                "蔭油原料"
              ]
            ]
          },
          "options": [
            {
              "id": "A",
              "text": "(A) 三者皆是由野生種的營養器官培育而來",
              "isCorrect": false,
              "feedback": "表中三者種子色澤與特性各異，主要是經有性生殖與人工選育而來，且種子屬生殖器官。"
            },
            {
              "id": "B",
              "text": "(B) 三者的種子用途雖不同但皆是營養器官",
              "isCorrect": false,
              "feedback": "花、果實、種子屬於「生殖器官」，根、莖、葉才是營養器官！"
            },
            {
              "id": "C",
              "text": "(C) 三者的不同特性主要經自然環境篩選而來",
              "isCorrect": false,
              "feedback": "題幹明言「人類培育出經濟作物」，主要是人工育種（人擇）篩選而來。"
            },
            {
              "id": "D",
              "text": "(D) 三者中任兩者相互授粉可產生具生殖能力子代",
              "isCorrect": true,
              "feedback": ""
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "三者學名皆為 Glycine max，屬於「同一物種」，彼此交配授粉可產生具生殖能力的子代。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "種子屬於植物的營養器官。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "種皮顏色不同就代表牠們屬於三個不同物種，無法互相授粉。",
              "isCorrect": false
            }
          ],
          "coreNote": "學名相同＝同種生物 → 互相交配可生具生殖能力子代。",
          "explanation": "看表格第二列！黃豆、毛豆、黑豆的學名都是 Glycine max，代表牠們是「同一物種」（同種不同品種），既然是同種，任兩者互相授粉就能產生具有生殖能力的子代。"
        },
        {
          "id": "down_ch2_u5_q6",
          "text": "6. 大雄進行青蛙無性生殖實驗，先取綠色蛙的卵細胞，並去除其細胞核，之後再取褐色蛙的細胞核植入綠色蛙的卵細胞中。則以此種方式產生之幼蛙的性狀為下列何者？（95年基測一）",
          "options": [
            {
              "id": "A",
              "text": "(A) 保有綠色蛙的性狀",
              "isCorrect": false,
              "feedback": "綠色蛙的卵細胞核已被移除，卵細胞質不決定主要遺傳性狀。"
            },
            {
              "id": "B",
              "text": "(B) 保有褐色蛙的性狀",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 與綠色蛙及褐色蛙性狀皆不同",
              "isCorrect": false,
              "feedback": "幼蛙遺傳物質來自褐色蛙細胞核，會保有褐色蛙性狀。"
            },
            {
              "id": "D",
              "text": "(D) 保有綠色蛙及褐色蛙各一半的性狀",
              "isCorrect": false,
              "feedback": "此過程無受精結合，遺傳物質幾乎全來自褐色蛙細胞核，非各一半。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "遺傳物質（染色體／基因）位於細胞核中，複製生物性狀必像「提供細胞核」的褐色蛙。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "複製生物性狀由提供卵細胞質的綠色蛙決定。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "細胞核與卵細胞質各決定一半性狀。",
              "isCorrect": false
            }
          ],
          "coreNote": "複製動物像「提供細胞核者」（與提供去核卵、代孕母體無關）。",
          "explanation": "生物的遺傳物質在「細胞核」裡！這隻青蛙的細胞核是「褐色蛙」提供的，所以長大後性狀完全像提供細胞核的褐色蛙，跟提供卵細胞質的綠色蛙無關。"
        },
        {
          "id": "down_ch2_u5_q7",
          "text": "7. 科學家要研究某揮發性藥劑對老鼠生存及繁衍的影響，把同齡的 50 隻雄鼠和 50 隻未懷孕雌鼠，飼養在每天都可穩定釋出此藥劑的房間，連續 100 天記錄此房間內老鼠的存活個體數，並把所得的數據作成附圖。下列有關這些老鼠和此藥劑的相關推論，何者最合理？（100年基測二）",
          "image": "images/down_ch2/u5_q7_rat_survival.jpg",
          "imageCaption": "附圖：老鼠存活個體數隨時間（0～100 天）變化圖",
          "options": [
            {
              "id": "A",
              "text": "(A) 此藥劑造成老鼠無法生出子代",
              "isCorrect": false,
              "feedback": "第 30 天後老鼠數量由約 10 隻回升至 60 隻以上，顯示存活老鼠成功繁衍了子代。"
            },
            {
              "id": "B",
              "text": "(B) 老鼠為了生存而對此藥劑產生抵抗力",
              "isCorrect": false,
              "feedback": "大迷思！突變是隨機的，生物不會「為了生存」而主動變出抵抗力。"
            },
            {
              "id": "C",
              "text": "(C) 此藥劑造成 50 隻未懷孕的雌鼠全數死亡",
              "isCorrect": false,
              "feedback": "若雌鼠全數死亡，第 30 天後就不可能繁殖使族群數量回升。"
            },
            {
              "id": "D",
              "text": "(D) 有些老鼠原本就對此藥劑具抵抗力且生出子代",
              "isCorrect": true,
              "feedback": ""
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "族群先驟降後回升，代表原本就有少數老鼠天生具抗藥性（個體差異），存活後繁衍出抗藥後代。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "老鼠接觸藥劑後為了活下去，會主動誘發基因突變產生抵抗力。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "第 30 天後數量增加代表所有 50 隻雌鼠都已全數死亡。",
              "isCorrect": false
            }
          ],
          "coreNote": "抗藥性是「原本就存在個體差異」，不是為了生存才變出來！",
          "explanation": "破除迷思必考題！老鼠不是因為噴了藥才「突然變出抵抗力」（突變是隨機的，不會因為環境需要才發生），而是這 100 隻老鼠當中，原本就有少數個體天生對藥劑有抵抗力，牠們存活下來並繁殖後代，數量才慢慢回升。"
        },
        {
          "id": "down_ch2_u5_q8",
          "text": "8. 將蒼蠅養在甲、乙兩瓶中，甲瓶內有放捕蠅紙，乙瓶內沒放捕蠅紙，其餘實驗條件皆相同（培養基、有翅和無翅的蒼蠅皆等量、兩瓶皆以棉花塞住……等，且培養基可提供蒼蠅所需的足量養分）。8 天後，甲瓶內僅無翅的蒼蠅存活，捕蠅紙上皆是有翅的死蒼蠅，但乙瓶內有翅和無翅的蒼蠅皆存活，如附圖所示。下列對此實驗的解釋或推論，何者最合理？（100年基測一）",
          "image": "images/down_ch2/u5_q8_fly_bottles.png",
          "imageCaption": "附圖：甲瓶（含捕蠅紙）與乙瓶（無捕蠅紙）8 天後蒼蠅存活情形",
          "options": [
            {
              "id": "A",
              "text": "(A) 甲瓶的環境較不利於有翅的蒼蠅生存",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "B",
              "text": "(B) 乙瓶內有翅的蒼蠅能存活是因為發生突變",
              "isCorrect": false,
              "feedback": "乙瓶沒有捕蠅紙，有翅蒼蠅本來就能存活，與突變無關。"
            },
            {
              "id": "C",
              "text": "(C) 無翅的蒼蠅比有翅的蒼蠅更適合生存於乙瓶",
              "isCorrect": false,
              "feedback": "乙瓶中兩者皆順利存活，看不出無翅較適合。"
            },
            {
              "id": "D",
              "text": "(D) 此實驗可推論出若蒼蠅不常使用翅則翅會退化",
              "isCorrect": false,
              "feedback": "無翅蒼蠅原本就已放入瓶中，這是環境篩選結果，不是「用進廢退」。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "甲瓶放捕蠅紙使會飛的有翅蒼蠅全數被黏死，證明甲瓶環境不利於有翅蒼蠅生存。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "甲瓶裡的有翅蒼蠅是因為不常飛才退化成無翅蒼蠅。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "乙瓶內有翅蒼蠅存活是因為發生了抗捕蠅紙突變。",
              "isCorrect": false
            }
          ],
          "coreNote": "突變／性狀有利或有害由「環境」篩選決定（非用進廢退）。",
          "explanation": "甲瓶掛了捕蠅紙，會飛的有翅蒼蠅飛起來就被黏死，不會飛的無翅蒼蠅待在底部反而活下來，這說明「甲瓶的環境不利於有翅蒼蠅生存」（突變有利或有害要看環境決定）。"
        },
        {
          "id": "down_ch2_u5_q9",
          "text": "9. 據報導，第二匹複製馬是英國科學家從賽馬場中，選出常勝的冠軍馬所複製出來的。關於複製馬的敘述，下列何者錯誤？（96年基測二）",
          "options": [
            {
              "id": "A",
              "text": "(A) 這是一種生物技術的產物",
              "isCorrect": false,
              "feedback": "此敘述正確！複製動物屬於現代生物技術。本題要找「錯誤」者。"
            },
            {
              "id": "B",
              "text": "(B) 和試管嬰兒一樣是體外受精",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 胚胎需在母馬的子宮內發育",
              "isCorrect": false,
              "feedback": "此敘述正確！哺乳動物複製胚胎仍需植入代理孕母子宮內發育。"
            },
            {
              "id": "D",
              "text": "(D) 毛色和冠軍馬的顏色相同",
              "isCorrect": false,
              "feedback": "此敘述正確！細胞核來自冠軍馬，故遺傳性狀（毛色）與冠軍馬相同。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "試管嬰兒有精卵結合（有性生殖）；複製馬是體細胞核轉植、沒有受精作用（無性生殖）。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "複製馬不需要在母馬子宮內發育，全程在試管長成幼馬。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "複製馬的毛色會跟代理孕母一樣，與冠軍馬無關。",
              "isCorrect": false
            }
          ],
          "coreNote": "試管嬰兒＝體外受精（有性）；複製動物＝無受精（無性）。",
          "explanation": "試管嬰兒有精子和卵子結合（體外受精），屬於「有性生殖」；複製馬是把冠軍馬的體細胞核植入去核卵細胞中，完全「沒有受精作用」，屬於「無性生殖」！"
        }
      ]
    },
    {
      "id": "down_ch2_u6",
      "title": "二、題組",
      "focusTitle": "重點整理（題組演練）黑熊分布與遺傳鑑定",
      "focusLines": [
        "本節收錄下冊 CH2 歷屆會考題組：題組（一）黑熊分布與櫟樹果實及性別鑑定（108年會考，2 小題）。",
        "解題提醒：① 比對表格數據時，同時看「植株棵數」與「果實結果量」何者與黑熊總數呈正相關；② 腸壁細胞屬於「體細胞」，鑑定性別看「性染色體」。"
      ],
      "questions": [
        {
          "id": "down_ch2_u6_q1",
          "subLabel": "題組(一) 第(1)題（108年會考）",
          "groupTitle": "題組（一）黑熊分布與性別鑑定（108年會考）",
          "passage": "黑熊分布的數量會因棲地的條件而有差異，研究發現黑熊秋冬季時會大量覓食櫟樹的果實。附表為某月分甲、乙、丙三個不同山區內櫟樹和黑熊的調查數量，以及櫟樹的果實結果量。在調查過程中，研究員收集黑熊的糞便，利用脫落在糞便中的腸壁細胞來分析細胞內的遺傳物質，以鑑定黑熊的性別及記錄數量。",
          "table": {
            "caption": "附表：甲、乙、丙三個山區櫟樹與黑熊調查資料",
            "headers": [
              "山區",
              "櫟樹－植株",
              "櫟樹－果實結果量",
              "黑熊－雌性",
              "黑熊－雄性"
            ],
            "rows": [
              [
                "甲",
                "約 250 棵",
                "大量果實",
                "8 隻",
                "3 隻"
              ],
              [
                "乙",
                "約 300 棵",
                "果實稀少",
                "2 隻",
                "1 隻"
              ],
              [
                "丙",
                "約 250 棵",
                "大量果實",
                "3 隻",
                "8 隻"
              ]
            ]
          },
          "text": "(1) 根據本文，關於甲、乙、丙三區黑熊分布的推論，下列何者最合理？",
          "options": [
            {
              "id": "A",
              "text": "(A) 櫟樹的棵數越多，黑熊的數量就較多",
              "isCorrect": false,
              "feedback": "乙區櫟樹 300 棵最多，但黑熊總數只有 3 隻最少，故與棵數非正相關。"
            },
            {
              "id": "B",
              "text": "(B) 櫟樹的棵數會影響雌、雄黑熊所占的比例",
              "isCorrect": false,
              "feedback": "甲、丙兩區櫟樹皆約 250 棵，但甲區雌多於雄（8：3）、丙區雄多於雌（3：8），無固定關係。"
            },
            {
              "id": "C",
              "text": "(C) 櫟樹果實的結果量越多，黑熊的數量就較多",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "D",
              "text": "(D) 櫟樹的果實結果量會影響雌、雄黑熊所占的比例",
              "isCorrect": false,
              "feedback": "甲、丙兩區皆為大量果實，但雌雄比例完全相反，故無法推論影響雌雄比。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "甲、丙兩區皆「大量果實」各有 11 隻黑熊；乙區棵數最多但「果實稀少」僅 3 隻，故看果實結果量。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "乙區櫟樹棵數最多，所以黑熊數量也應該最多。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "甲、丙兩區果實皆大量，且兩區的雌雄比例完全一樣。",
              "isCorrect": false
            }
          ],
          "coreNote": "甲丙大量果實各 11 隻、乙果實稀少僅 3 隻 → 果實多則黑熊多。",
          "explanation": "直接對照表格數字：甲區（250 棵、大量果實）有 11 隻黑熊，丙區（250 棵、大量果實）也有 11 隻黑熊；乙區（300 棵最多，但果實稀少）卻只有 3 隻黑熊！可見黑熊數量跟「果實結果量」才有關。"
        },
        {
          "id": "down_ch2_u6_q2",
          "subLabel": "題組(一) 第(2)題（108年會考）",
          "groupTitle": "題組（一）黑熊分布與性別鑑定（108年會考）",
          "passage": "黑熊分布的數量會因棲地的條件而有差異，研究發現黑熊秋冬季時會大量覓食櫟樹的果實。附表為某月分甲、乙、丙三個不同山區內櫟樹和黑熊的調查數量，以及櫟樹的果實結果量。在調查過程中，研究員收集黑熊的糞便，利用脫落在糞便中的腸壁細胞來分析細胞內的遺傳物質，以鑑定黑熊的性別及記錄數量。",
          "table": {
            "caption": "附表：甲、乙、丙三個山區櫟樹與黑熊調查資料",
            "headers": [
              "山區",
              "櫟樹－植株",
              "櫟樹－果實結果量",
              "黑熊－雌性",
              "黑熊－雄性"
            ],
            "rows": [
              [
                "甲",
                "約 250 棵",
                "大量果實",
                "8 隻",
                "3 隻"
              ],
              [
                "乙",
                "約 300 棵",
                "果實稀少",
                "2 隻",
                "1 隻"
              ],
              [
                "丙",
                "約 250 棵",
                "大量果實",
                "3 隻",
                "8 隻"
              ]
            ]
          },
          "text": "(2) 已知黑熊性別決定的機制和人類相同，根據本文，研究員主要是利用下列何者的遺傳物質鑑定黑熊的性別？",
          "options": [
            {
              "id": "A",
              "text": "(A) 體細胞的體染色體",
              "isCorrect": false,
              "feedback": "體染色體在雌雄個體間無性別差異，無法用來鑑定性別。"
            },
            {
              "id": "B",
              "text": "(B) 體細胞的性染色體",
              "isCorrect": true,
              "feedback": ""
            },
            {
              "id": "C",
              "text": "(C) 生殖細胞的體染色體",
              "isCorrect": false,
              "feedback": "糞便中脫落的腸壁細胞是體細胞而非生殖細胞，且性別鑑定看性染色體。"
            },
            {
              "id": "D",
              "text": "(D) 生殖細胞的性染色體",
              "isCorrect": false,
              "feedback": "腸壁細胞屬於體細胞，不是精子或卵子等生殖細胞。"
            }
          ],
          "clues": [
            {
              "id": "c1",
              "text": "糞便中脫落的「腸壁細胞」屬體細胞，鑑定性別（XX 或 XY）看其中的「性染色體」。",
              "isCorrect": true
            },
            {
              "id": "c2",
              "text": "腸壁細胞屬於生殖細胞。",
              "isCorrect": false
            },
            {
              "id": "c3",
              "text": "性別是由體染色體決定，性染色體只出現在生殖器官。",
              "isCorrect": false
            }
          ],
          "coreNote": "腸壁細胞＝體細胞；鑑定性別（XX／XY）看「性染色體」。",
          "explanation": "糞便中脫落的「腸壁細胞」是黑熊的「體細胞」，而要鑑定性別（XX 或 XY），看的是體細胞裡的第 23 對「性染色體」。"
        }
      ]
    }
  ]
};
