// 離線免伺服器題庫檔案（與 up_ch3_data.json 100% 同步）
window.CHAPTER_DATA_REGISTRY = window.CHAPTER_DATA_REGISTRY || {};
window.CHAPTER_DATA_REGISTRY["up_ch3"] = {
  "chapterId": "up_ch3",
  "chapter": "上冊 CH3 生物運輸構造",
  "units": [
    {
      "id": "up_ch3_u1",
      "title": "（一）植物運輸構造",
      "defaultRequiredCount": 5,
      "focusTitle": "📖 講義重點整理（一）植物運輸構造",
      "focusLines": [
        "(一)植物運輸構造",
        "　運輸物質　運輸方向　形成部位　位置",
        "韌皮部　{{養分}}(葉)　{{↑  ↓}}　{{樹皮}}　外",
        "木質部　{{水、礦物質}}(根)　{{↑}}　{{木材}}　內",
        "有皮靠近皮;有木形成木",
        "皮在癢"
      ],
      "focusTable": {
        "headers": [
          "",
          "莖",
          "環狀剝皮影響",
          "形成層",
          "變粗",
          "例子"
        ],
        "rows": [
          [
            "單子葉植物",
            "{{散生 排列}}",
            "{{✕}}",
            "{{✕}}",
            "{{✕}}",
            "玉米"
          ],
          [
            "雙子葉植物",
            "{{環狀 排列}}",
            "{{✓}}",
            "{{✓}}",
            "{{✓}}",
            "向日葵"
          ]
        ]
      },
      "focusLinesAfter": [
        "幫助水吸收與流動",
        "1.根毛 2.毛細現象 3.氣孔:{{蒸散作用}}(最主要) 4.氣態水由氣孔出去，有葉快於無葉。",
        "年輪(皆由{{木質部}}構成): 1.春夏—細胞大、顏色淺 2.秋冬—細胞小、顏色深"
      ],
      "questions": [
        {
          "id": "q1",
          "source": "97年基測二",
          "image": null,
          "stem": "關於維管束植物體內水分與礦物質之吸收與運輸，下列敘述何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 水分主要是由氣孔吸收",
              "isCorrect": false,
              "feedback": "氣孔主要讓水蒸氣散出。"
            },
            {
              "id": "c2",
              "text": "🔍 根負責吸收水分和礦物質",
              "isCorrect": true,
              "feedback": "抓到重點了！根是礦物質的主要吸收部位。"
            },
            {
              "id": "c3",
              "text": "🔍 兩者皆主要以擴散作用向上運輸",
              "isCorrect": false,
              "feedback": "長距離輸水主要靠木質部中的水流。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 水分主要是由氣孔吸收",
              "isCorrect": false,
              "feedback": "氣孔主要讓水蒸氣散出。"
            },
            {
              "id": "B",
              "text": "(B) 礦物質主要是由根部吸收",
              "isCorrect": true,
              "feedback": "根是礦物質的主要吸收部位。"
            },
            {
              "id": "C",
              "text": "(C) 兩者皆主要以擴散作用向上運輸",
              "isCorrect": false,
              "feedback": "長距離輸水主要靠木質部中的水流。"
            },
            {
              "id": "D",
              "text": "(D) 水分主要是靠維管束的韌皮部運輸",
              "isCorrect": false,
              "feedback": "韌皮部主要運送葉製造的養分。"
            }
          ],
          "coreNote": "根吸水鹽木質部上送",
          "explanation": "植物靠「根部」吸收水分與礦物質，再由「木質部」藉蒸散作用向上運送。"
        },
        {
          "id": "q2",
          "source": "93年基測二",
          "image": "images/up_ch3/u1_q2.png",
          "stem": "將咸豐草插於裝有黑色墨水的量筒中，如右圖所示。1小時之後將莖橫切，取一薄片置於顯微鏡下觀察，此時所見的情形，最可能為下列何者？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 先挑維管束散生的切面",
              "isCorrect": false,
              "feedback": "再看一次題幹問的是什麼。環列的維管束內側是木質部，會被墨水染黑。"
            },
            {
              "id": "c2",
              "text": "🔍 環列的維管束外側染色",
              "isCorrect": false,
              "feedback": "試著回到圖表或題幹找依據。環列的維管束內側是木質部，會被墨水染黑。"
            },
            {
              "id": "c3",
              "text": "🔍 維管束呈環狀，內側木質部染黑",
              "isCorrect": true,
              "feedback": "抓到重點了！環列的維管束內側是木質部，會被墨水染黑。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 如圖",
              "isCorrect": false,
              "feedback": "這張圖的維管束散生，與咸豐草的莖不符。"
            },
            {
              "id": "B",
              "text": "(B) 如圖",
              "isCorrect": false,
              "feedback": "維管束散生，且未呈現環狀維管束內側染色。"
            },
            {
              "id": "C",
              "text": "(C) 如圖",
              "isCorrect": true,
              "feedback": "環列的維管束內側是木質部，會被墨水染黑。"
            },
            {
              "id": "D",
              "text": "(D) 如圖",
              "isCorrect": false,
              "feedback": "染色在維管束外側，外側主要是韌皮部。"
            }
          ],
          "coreNote": "雙子葉莖內側木質染黑",
          "explanation": "咸豐草是雙子葉植物，莖的維管束呈環狀排列。墨水隨水沿木質部上升，故維管束靠莖中心的一側染黑，對應圖(C)。"
        },
        {
          "id": "q3",
          "source": "104年會考",
          "image": "images/up_ch3/u1_q3.png",
          "stem": "附圖為某種植物莖部橫切面的構造示意圖。已知「介殼蟲」是以此種植物韌皮部中的汁液為食，若想分析介殼蟲所吸取的成分，則應選擇圖中的哪一部位進行研究最合適？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 從維管束外側找輸送醣類的構造",
              "isCorrect": true,
              "feedback": "抓到重點了！甲在外側，是介殼蟲取食的韌皮部。"
            },
            {
              "id": "c2",
              "text": "🔍 乙",
              "isCorrect": false,
              "feedback": "乙是內側的木質部，主要輸送水和礦物質。"
            },
            {
              "id": "c3",
              "text": "🔍 丙",
              "isCorrect": false,
              "feedback": "丙是形成層，主要進行細胞分裂。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲",
              "isCorrect": true,
              "feedback": "甲在外側，是介殼蟲取食的韌皮部。"
            },
            {
              "id": "B",
              "text": "(B) 乙",
              "isCorrect": false,
              "feedback": "乙是內側的木質部，主要輸送水和礦物質。"
            },
            {
              "id": "C",
              "text": "(C) 丙",
              "isCorrect": false,
              "feedback": "丙是形成層，主要進行細胞分裂。"
            },
            {
              "id": "D",
              "text": "(D) 丁",
              "isCorrect": false,
              "feedback": "丁位於莖的中央，並非維管束外側的韌皮部。"
            }
          ],
          "coreNote": "介殼蟲吸外側韌皮汁",
          "explanation": "介殼蟲吸取「韌皮部」裡的養分，雙子葉莖的維管束中靠外側的甲才是韌皮部（乙是木質部、丙是形成層）。"
        },
        {
          "id": "q4",
          "source": "98年基測一",
          "image": "images/up_ch3/u1_q4.png",
          "stem": "某植物莖橫切面的構造示意圖如下圖(a)，其葉片切面的構造示意圖如下圖(b)，整株植物體內物質運輸方向的示意圖如下圖(c)。根據此三圖，下列有關水分運輸的部位與箭頭所示之運輸方向，何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 甲和丙：運輸方向如戊所示",
              "isCorrect": false,
              "feedback": "甲、丙與箭頭戊未對應根到葉的輸水路徑。"
            },
            {
              "id": "c2",
              "text": "🔍 把莖和葉的木質部與向上箭頭配對",
              "isCorrect": true,
              "feedback": "抓到重點了！乙、丁都是圖中的木質部，己表示由根向上運水。"
            },
            {
              "id": "c3",
              "text": "🔍 甲和丁：運輸方向如戊所示",
              "isCorrect": false,
              "feedback": "丁的位置符合，莖應選乙，方向應選己。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲和丙：運輸方向如戊所示",
              "isCorrect": false,
              "feedback": "甲、丙與箭頭戊未對應根到葉的輸水路徑。"
            },
            {
              "id": "B",
              "text": "(B) 甲和丁：運輸方向如戊所示",
              "isCorrect": false,
              "feedback": "丁的位置符合，莖應選乙，方向應選己。"
            },
            {
              "id": "C",
              "text": "(C) 乙和丙；運輸方向如己所示",
              "isCorrect": false,
              "feedback": "乙和己符合，葉應選圖中標示木質部的丁。"
            },
            {
              "id": "D",
              "text": "(D) 乙和丁；運輸方向如己所示",
              "isCorrect": true,
              "feedback": "乙、丁都是圖中的木質部，己表示由根向上運水。"
            }
          ],
          "coreNote": "莖乙葉丁木質水向上",
          "explanation": "乙是莖內側的木質部，丁是葉片維管束中的木質部。此圖從根吸收的水分循木質部向上送到莖與葉，方向如己。"
        },
        {
          "id": "q5",
          "source": "91年基測一",
          "image": null,
          "stem": "下列有關年輪的敘述，何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 可根據年輪來判斷玉米的年齡",
              "isCorrect": false,
              "feedback": "玉米莖沒有形成典型年輪的維管束形成層。"
            },
            {
              "id": "c2",
              "text": "🔍 韌皮部細胞受氣候影響而形成年輪",
              "isCorrect": false,
              "feedback": "形成環紋的是木質部。"
            },
            {
              "id": "c3",
              "text": "🔍 年輪是不同季節形成的木質部",
              "isCorrect": true,
              "feedback": "抓到重點了！木材主要由木質部構成，年輪就在木材中。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 可根據年輪來判斷玉米的年齡",
              "isCorrect": false,
              "feedback": "玉米莖沒有形成典型年輪的維管束形成層。"
            },
            {
              "id": "B",
              "text": "(B) 韌皮部細胞受氣候影響而形成年輪",
              "isCorrect": false,
              "feedback": "形成環紋的是木質部。"
            },
            {
              "id": "C",
              "text": "(C) 環紋的部分是木質部，俗稱為木材",
              "isCorrect": true,
              "feedback": "木材主要由木質部構成，年輪就在木材中。"
            },
            {
              "id": "D",
              "text": "(D) 環紋有深有淺是因形成層細胞大小不一",
              "isCorrect": false,
              "feedback": "深淺主要源於不同季節新生木質部細胞的差異。"
            }
          ],
          "coreNote": "深淺年輪全屬木質部",
          "explanation": "年輪的一圈圈環紋全都是「木質部」（俗稱木材），玉米是單子葉植物沒有形成層，不會有年輪。"
        },
        {
          "id": "q6",
          "source": "概念統整題",
          "image": null,
          "stem": "有關木本植物的維管束，下列比較何者有誤？",
          "table": {
            "headers": [
              "選項",
              "項目",
              "木質部",
              "韌皮部"
            ],
            "rows": [
              [
                "(A)",
                "運輸物質",
                "水及礦物質",
                "養分"
              ],
              [
                "(B)",
                "運輸方向",
                "由下而上",
                "可向上，可向下"
              ],
              [
                "(C)",
                "形成部位",
                "形成木材",
                "包含在樹皮內"
              ],
              [
                "(D)",
                "顏色深淺",
                "春夏長得快，顏色淺",
                "秋冬長得慢，顏色深"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 找出把木材的深淺年輪分到韌皮部的選項",
              "isCorrect": true,
              "feedback": "抓到重點了！秋冬較深的部分也屬木質部，表格將它列在韌皮部欄是錯誤的。"
            },
            {
              "id": "c2",
              "text": "🔍 「韌皮部包含在樹皮內」這句有誤",
              "isCorrect": false,
              "feedback": "再看一次題幹問的是什麼。秋冬較深的部分也屬木質部，表格將它列在韌皮部欄是錯誤的。"
            },
            {
              "id": "c3",
              "text": "🔍 木質部主要輸送養分",
              "isCorrect": false,
              "feedback": "試著回到圖表或題幹找依據。秋冬較深的部分也屬木質部，表格將它列在韌皮部欄是錯誤的。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 運輸物質｜水及礦物質｜養分",
              "isCorrect": false,
              "feedback": "水及礦物質走木質部，養分走韌皮部，配對正確。"
            },
            {
              "id": "B",
              "text": "(B) 運輸方向｜由下而上｜可向上，可向下",
              "isCorrect": false,
              "feedback": "木質部輸水向上，韌皮部依養分來源和需求可上可下。"
            },
            {
              "id": "C",
              "text": "(C) 形成部位｜形成木材｜包含在樹皮內",
              "isCorrect": false,
              "feedback": "木質部形成木材，韌皮部包含在樹皮內，這項正確。"
            },
            {
              "id": "D",
              "text": "(D) 顏色深淺｜春夏長得快，顏色淺｜秋冬長得慢，顏色深",
              "isCorrect": true,
              "feedback": "秋冬較深的部分也屬木質部，表格將它列在韌皮部欄是錯誤的。"
            }
          ],
          "coreNote": "春淺秋深全是木質部",
          "explanation": "春夏生長較快形成色淺的早材，秋冬生長較慢形成色較深的晚材。兩者都在木質部，表格(D)把晚材特徵列到韌皮部，因此有誤。"
        },
        {
          "id": "q7",
          "source": "99年基測一",
          "image": "images/up_ch3/u1_q7.png",
          "stem": "附圖為某植物的構造示意圖。有關植物體內物質運輸的敘述，下列何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 養分僅可由丙輸送到乙",
              "isCorrect": false,
              "feedback": "養分可由葉乙輸往其他器官，並非只能由丙送到乙。"
            },
            {
              "id": "c2",
              "text": "🔍 葉片乙製造的養分可送到花和根",
              "isCorrect": true,
              "feedback": "抓到重點了！乙是葉，可把養分送到花甲，也可送到根丁。"
            },
            {
              "id": "c3",
              "text": "🔍 水分僅可由甲輸送到丁",
              "isCorrect": false,
              "feedback": "根丁才是主要吸水部位，圖中水分不會只從花甲流向根丁。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 養分僅可由丙輸送到乙",
              "isCorrect": false,
              "feedback": "養分可由葉乙輸往其他器官，並非只能由丙送到乙。"
            },
            {
              "id": "B",
              "text": "(B) 水分僅可由甲輸送到丁",
              "isCorrect": false,
              "feedback": "根丁才是主要吸水部位，圖中水分不會只從花甲流向根丁。"
            },
            {
              "id": "C",
              "text": "(C) 養分可由乙輸送到甲，也可由乙輸送到丁",
              "isCorrect": true,
              "feedback": "乙是葉，可把養分送到花甲，也可送到根丁。"
            },
            {
              "id": "D",
              "text": "(D) 水分可由丙輸送到乙，也可由丙輸送到丁",
              "isCorrect": false,
              "feedback": "水主要由根丁吸收，再向上輸送。"
            }
          ],
          "coreNote": "葉造養分上下皆可送",
          "explanation": "乙（葉片）製造的養分由韌皮部雙向運送，可以往上送到甲（花），也可以往下送到丁（根）。"
        },
        {
          "id": "q8",
          "source": "92年基測二",
          "image": null,
          "stem": "取帶有等數量葉片的鴨跖草枝條，做不同的處理如附表，而後放入盛水的100 mL量筒中，使液面等高，置於陽光充分的室外4小時後，哪一個量筒水位最高？",
          "table": {
            "caption": "（註：凡士林是一種油膏）",
            "headers": [
              "量筒編號",
              "鴨跖草的處理方法"
            ],
            "rows": [
              [
                "甲",
                "在莖表皮塗上凡士林"
              ],
              [
                "乙",
                "在葉的下表皮塗上凡士林"
              ],
              [
                "丙",
                "在葉的上表皮塗上凡士林"
              ],
              [
                "丁",
                "不做任何處理"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 甲",
              "isCorrect": false,
              "feedback": "塗莖表皮未堵住葉片下表皮的多數氣孔。"
            },
            {
              "id": "c2",
              "text": "🔍 丙",
              "isCorrect": false,
              "feedback": "上表皮塗凡士林仍留下下表皮的多數氣孔。"
            },
            {
              "id": "c3",
              "text": "🔍 抑制蒸散最多的量筒，水位最高",
              "isCorrect": true,
              "feedback": "抓到重點了！葉下表皮塗凡士林，堵住較多氣孔，水位最高。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲",
              "isCorrect": false,
              "feedback": "塗莖表皮未堵住葉片下表皮的多數氣孔。"
            },
            {
              "id": "B",
              "text": "(B) 乙",
              "isCorrect": true,
              "feedback": "葉下表皮塗凡士林，堵住較多氣孔，水位最高。"
            },
            {
              "id": "C",
              "text": "(C) 丙",
              "isCorrect": false,
              "feedback": "上表皮塗凡士林仍留下下表皮的多數氣孔。"
            },
            {
              "id": "D",
              "text": "(D) 丁",
              "isCorrect": false,
              "feedback": "未處理的葉片仍可持續蒸散。"
            }
          ],
          "coreNote": "堵住下表皮水位最高",
          "explanation": "陸生植物氣孔多在「葉片下表皮」，下表皮塗凡士林（乙組）會堵住氣孔，水分散失最少，量筒水位最高。"
        },
        {
          "id": "q9",
          "source": "103年會考",
          "image": null,
          "stem": "阿碩要把他家庭院中的樹木移植到別處，他寫下移植樹木時的建議及列出此建議的主要原因，如下表所示，其中下列哪一要點的建議與其主要原因不相符合？",
          "table": {
            "headers": [
              "要點",
              "建議",
              "主要原因"
            ],
            "rows": [
              [
                "甲",
                "夜晚時進行移植比白天好",
                "減少蒸散作用"
              ],
              [
                "乙",
                "剪除部分的枝葉",
                "幫助莖內的水上升至葉"
              ],
              [
                "丙",
                "黏在根上的土不要移除",
                "避免傷害根部構造"
              ],
              [
                "丁",
                "移植後不要立即施撒高濃度的肥料",
                "避免根部的水分流失"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 找出剪葉建議所配的錯誤理由",
              "isCorrect": true,
              "feedback": "抓到重點了！剪葉是為了降低蒸散、保住水分。"
            },
            {
              "id": "c2",
              "text": "🔍 剪葉的目的是幫水上升",
              "isCorrect": false,
              "feedback": "再看一次題幹問的是什麼。剪葉是為了降低蒸散、保住水分。"
            },
            {
              "id": "c3",
              "text": "🔍 根上的泥土要去掉才好移植",
              "isCorrect": false,
              "feedback": "試著回到圖表或題幹找依據。剪葉是為了降低蒸散、保住水分。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲",
              "isCorrect": false,
              "feedback": "夜間蒸散通常較弱，配對合理。"
            },
            {
              "id": "B",
              "text": "(B) 乙",
              "isCorrect": true,
              "feedback": "剪葉是為了降低蒸散、保住水分。"
            },
            {
              "id": "C",
              "text": "(C) 丙",
              "isCorrect": false,
              "feedback": "保留根上泥土可保護細根與根毛。"
            },
            {
              "id": "D",
              "text": "(D) 丁",
              "isCorrect": false,
              "feedback": "高濃度肥料可能使根部水分外流，故暫勿施用。"
            }
          ],
          "coreNote": "剪葉是減少水分蒸散",
          "explanation": "移植樹木時剪掉部分枝葉，是為了「減少蒸散作用」、防止水分散失過快，並不是幫助水上升。"
        },
        {
          "id": "q10",
          "source": "100北聯",
          "image": "images/up_ch3/u1_q10.png",
          "stem": "編號1到5的五支試管分別為不同的實驗裝置，每支試管皆裝有等量的水，如附圖所示。若要研究「葉片的有無」和「蒸散作用的速率」之關係，下列何種組合可作為此實驗設計的實驗組與對照組？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 編號1和2",
              "isCorrect": false,
              "feedback": "1沒有植物，2有枝條，改變的條件超過葉片有無。"
            },
            {
              "id": "c2",
              "text": "🔍 找兩支根部相同、只有葉片有無不同的試管",
              "isCorrect": true,
              "feedback": "抓到重點了！4和5都有根，只比較有葉與無葉。"
            },
            {
              "id": "c3",
              "text": "🔍 編號1和3",
              "isCorrect": false,
              "feedback": "1沒有植物，3有枝條，無法單獨比較葉片。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 編號1和2",
              "isCorrect": false,
              "feedback": "1沒有植物，2有枝條，改變的條件超過葉片有無。"
            },
            {
              "id": "B",
              "text": "(B) 編號1和3",
              "isCorrect": false,
              "feedback": "1沒有植物，3有枝條，無法單獨比較葉片。"
            },
            {
              "id": "C",
              "text": "(C) 編號3和4",
              "isCorrect": false,
              "feedback": "3和4有無根部不同，也有葉片數量差異。"
            },
            {
              "id": "D",
              "text": "(D) 編號4和5",
              "isCorrect": true,
              "feedback": "4和5都有根，只比較有葉與無葉。"
            }
          ],
          "coreNote": "比較葉片只改葉有無",
          "explanation": "想測試「葉片的有無」對蒸散作用的影響，只能改變有沒有葉片，選都有根部的 4 和 5 最公平。"
        },
        {
          "id": "q11",
          "source": "105年會考",
          "image": null,
          "stem": "研究員利用工具鑽取榕樹樹幹的維管束組織，從樹皮表面上的X點垂直鑽入樹幹中心後，將取出的組織依其主要功能分別標示為甲、乙、丙，如附表所示。依表中的主要功能判斷，比較此三者與X點間的距離，下列何者最合理？",
          "table": {
            "headers": [
              "取出的組織",
              "主要功能"
            ],
            "rows": [
              [
                "甲",
                "運輸養分"
              ],
              [
                "乙",
                "運輸水分"
              ],
              [
                "丙",
                "細胞分裂"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 甲＜乙＜丙",
              "isCorrect": false,
              "feedback": "形成層丙應在木質部乙外側。"
            },
            {
              "id": "c2",
              "text": "🔍 乙＜丙＜甲",
              "isCorrect": false,
              "feedback": "木質部乙在形成層丙裡面，離X較遠。"
            },
            {
              "id": "c3",
              "text": "🔍 由外向內排韌皮部、形成層、木質部",
              "isCorrect": true,
              "feedback": "抓到重點了！甲輸養分、丙分裂、乙輸水，距離由近到遠。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲＜丙＜乙",
              "isCorrect": true,
              "feedback": "甲輸養分、丙分裂、乙輸水，距離由近到遠。"
            },
            {
              "id": "B",
              "text": "(B) 甲＜乙＜丙",
              "isCorrect": false,
              "feedback": "形成層丙應在木質部乙外側。"
            },
            {
              "id": "C",
              "text": "(C) 乙＜丙＜甲",
              "isCorrect": false,
              "feedback": "木質部乙在形成層丙裡面，離X較遠。"
            },
            {
              "id": "D",
              "text": "(D) 乙＜甲＜丙。",
              "isCorrect": false,
              "feedback": "韌皮部甲離樹皮表面比木質部乙近。"
            }
          ],
          "coreNote": "皮形成層木由外到內",
          "explanation": "從樹皮表面（X 點）往樹幹中心鑽進去，由外而內依序是韌皮部（甲）→形成層（丙）→木質部（乙），距離甲＜丙＜乙。"
        },
        {
          "id": "q12",
          "source": "92年基測一",
          "image": "images/up_ch3/u1_q12.png",
          "stem": "附圖為松樹樹幹橫切面的模式圖，下列敘述何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 圖中乙的細胞較大，對應生長旺季",
              "isCorrect": true,
              "feedback": "抓到重點了！乙細胞較大，符合溫暖多雨時形成的早材。"
            },
            {
              "id": "c2",
              "text": "🔍 這段樹幹的年齡約有六年",
              "isCorrect": false,
              "feedback": "這是局部細胞圖，不能據此數出六圈年輪。"
            },
            {
              "id": "c3",
              "text": "🔍 甲區運送養分，乙區運送水分",
              "isCorrect": false,
              "feedback": "甲、乙都是木質部的不同區帶。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 這段樹幹的年齡約有六年",
              "isCorrect": false,
              "feedback": "這是局部細胞圖，不能據此數出六圈年輪。"
            },
            {
              "id": "B",
              "text": "(B) 甲區運送養分，乙區運送水分",
              "isCorrect": false,
              "feedback": "甲、乙都是木質部的不同區帶。"
            },
            {
              "id": "C",
              "text": "(C) 甲區的細胞比乙區的小，生長也較快",
              "isCorrect": false,
              "feedback": "甲細胞較小，對應生長較慢的時節。"
            },
            {
              "id": "D",
              "text": "(D) 乙區的細胞是在氣候溫暖、雨量豐富的季節生長。",
              "isCorrect": true,
              "feedback": "乙細胞較大，符合溫暖多雨時形成的早材。"
            }
          ],
          "coreNote": "春夏細胞大而色淺",
          "explanation": "松樹年輪中，乙區細胞較大顆、顏色較淺，是在氣候溫暖、雨量豐富的春夏季快速生長出來的。"
        },
        {
          "id": "q13",
          "source": "113年會考",
          "image": null,
          "stem": "小書與小花將某株被子植物莖部的形成層外圍構造剔除，發現此株植物逐漸因根部無法獲得養分而死亡，以下為兩人對此株植物的推論：小書：此株植物較可能為雙子葉植物。小花：此株植物較可能為單子葉植物。下列對兩人推論的敘述何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 兩人均合理",
              "isCorrect": false,
              "feedback": "兩個推論互斥，題述支持小書。"
            },
            {
              "id": "c2",
              "text": "🔍 形成層外是韌皮部，去除後切斷養分輸送",
              "isCorrect": true,
              "feedback": "抓到重點了！具典型維管束形成層，且剝外圍使根缺養分，支持雙子葉。"
            },
            {
              "id": "c3",
              "text": "🔍 兩人均不合理",
              "isCorrect": false,
              "feedback": "題目已指出莖有形成層，足以支持小書。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 兩人均合理",
              "isCorrect": false,
              "feedback": "兩個推論互斥，題述支持小書。"
            },
            {
              "id": "B",
              "text": "(B) 兩人均不合理",
              "isCorrect": false,
              "feedback": "題目已指出莖有形成層，足以支持小書。"
            },
            {
              "id": "C",
              "text": "(C) 只有小書合理",
              "isCorrect": true,
              "feedback": "具典型維管束形成層，且剝外圍使根缺養分，支持雙子葉。"
            },
            {
              "id": "D",
              "text": "(D) 只有小花合理。",
              "isCorrect": false,
              "feedback": "國中常見的單子葉莖沒有這類維管束形成層。"
            }
          ],
          "coreNote": "剝除韌皮根缺養分",
          "explanation": "題目指出這株被子植物的莖具有形成層，且剔除形成層以外的組織後，切斷韌皮部供應根的養分。這符合常見雙子葉植物的莖，故只有小書的推論合理。"
        },
        {
          "id": "q14",
          "source": "109年會考",
          "image": "images/up_ch3/u1_q14.png",
          "stem": "圖1為植物體內物質運輸示意圖，圖2為葉片氣孔狀態示意圖。白天植物進行旺盛的蒸散作用時，有關體內水分運輸方向（甲或乙）及葉片氣孔狀態（丙或丁），下列組合何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 甲，丙",
              "isCorrect": false,
              "feedback": "丙確實張開，但甲的方向向下。"
            },
            {
              "id": "c2",
              "text": "🔍 甲，丁",
              "isCorrect": false,
              "feedback": "甲箭頭向下，丁的氣孔也關閉。"
            },
            {
              "id": "c3",
              "text": "🔍 根往葉送水，氣孔須張開",
              "isCorrect": true,
              "feedback": "抓到重點了！乙向上輸水，丙氣孔張開，兩者皆符合。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲，丙",
              "isCorrect": false,
              "feedback": "丙確實張開，但甲的方向向下。"
            },
            {
              "id": "B",
              "text": "(B) 甲，丁",
              "isCorrect": false,
              "feedback": "甲箭頭向下，丁的氣孔也關閉。"
            },
            {
              "id": "C",
              "text": "(C) 乙，丙",
              "isCorrect": true,
              "feedback": "乙向上輸水，丙氣孔張開，兩者皆符合。"
            },
            {
              "id": "D",
              "text": "(D) 乙，丁。",
              "isCorrect": false,
              "feedback": "乙方向正確，但丁的氣孔關閉。"
            }
          ],
          "coreNote": "氣孔開蒸散水向上",
          "explanation": "白天蒸散作用旺盛時，葉片保衛細胞吸水膨脹讓氣孔打開（丙），把水分由下往上拉（乙）。"
        }
      ]
    },
    {
      "id": "up_ch3_u2",
      "title": "（二）動物運輸構造 — 1. 血液",
      "defaultRequiredCount": 3,
      "focusTitle": "📖 講義重點整理（二）動物運輸構造 — 1. 血液",
      "focusLines": [
        "(二)動物運輸構造",
        "1.血液",
        "血漿(55%): 運輸養分",
        "   血球(45)%"
      ],
      "focusTable": {
        "headers": [
          "",
          "大小",
          "數量",
          "功能"
        ],
        "rows": [
          [
            "白血球",
            "{{1}}",
            "{{3}}",
            "殺菌"
          ],
          [
            "紅血球",
            "{{2}}",
            "{{1}}",
            "輸送氧氣"
          ],
          [
            "血小板",
            "{{3}}",
            "{{2}}",
            "凝血"
          ]
        ]
      },
      "questions": [
        {
          "id": "q1",
          "source": "98年基測二",
          "image": null,
          "stem": "人體所儲存的肝糖被分解為葡萄糖後，在血液中是由下列何者運輸至細胞？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 葡萄糖是溶在液相中的養分",
              "isCorrect": true,
              "feedback": "抓到重點了！葡萄糖溶在血漿中，隨血液送往細胞。"
            },
            {
              "id": "c2",
              "text": "🔍 白血球",
              "isCorrect": false,
              "feedback": "白血球主要參與免疫防禦。"
            },
            {
              "id": "c3",
              "text": "🔍 紅血球",
              "isCorrect": false,
              "feedback": "紅血球主要靠血紅素運氧。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 白血球",
              "isCorrect": false,
              "feedback": "白血球主要參與免疫防禦。"
            },
            {
              "id": "B",
              "text": "(B) 紅血球",
              "isCorrect": false,
              "feedback": "紅血球主要靠血紅素運氧。"
            },
            {
              "id": "C",
              "text": "(C) 血小板",
              "isCorrect": false,
              "feedback": "血小板協助止血與血液凝固。"
            },
            {
              "id": "D",
              "text": "(D) 血漿",
              "isCorrect": true,
              "feedback": "葡萄糖溶在血漿中，隨血液送往細胞。"
            }
          ],
          "coreNote": "葡萄糖搭血漿到細胞",
          "explanation": "肝糖分解後形成的葡萄糖溶在血漿中，隨血液運送到細胞。紅血球主要運氧，白血球負責防禦，血小板協助止血。"
        },
        {
          "id": "q2",
          "source": "94年基測一",
          "image": "images/up_ch3/u2_q2.png",
          "stem": "附圖為人體中的血液組成。下列敘述何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 甲可攜帶氧，以供給全身細胞利用",
              "isCorrect": false,
              "feedback": "甲是血小板，協助止血。"
            },
            {
              "id": "c2",
              "text": "🔍 辨認有明顯細胞核的大型白血球",
              "isCorrect": true,
              "feedback": "抓到重點了！丙是白血球，可參與防禦、對抗病原體。"
            },
            {
              "id": "c3",
              "text": "🔍 乙使血液呈紅色，具有攜帶養分的功能",
              "isCorrect": false,
              "feedback": "乙是血漿，可運送養分，但血液紅色主要來自紅血球中的血紅素。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲可攜帶氧，以供給全身細胞利用",
              "isCorrect": false,
              "feedback": "甲是血小板，協助止血。"
            },
            {
              "id": "B",
              "text": "(B) 乙使血液呈紅色，具有攜帶養分的功能",
              "isCorrect": false,
              "feedback": "乙是血漿，可運送養分，但血液紅色主要來自紅血球中的血紅素。"
            },
            {
              "id": "C",
              "text": "(C) 丙可對抗外來致病物質，保護人體健康",
              "isCorrect": true,
              "feedback": "丙是白血球，可參與防禦、對抗病原體。"
            },
            {
              "id": "D",
              "text": "(D) 丁在人體受傷時，可發揮幫助血液凝固的功能",
              "isCorrect": false,
              "feedback": "丁是紅血球，主要負責運氧。"
            }
          ],
          "coreNote": "血漿送養紅氧白防禦",
          "explanation": "甲是血小板（最小、凝血）、乙是血漿（運養分）、丙是白血球（最大有細胞核、殺菌）、丁是紅血球（運氧氣）。"
        },
        {
          "id": "q3",
          "source": "100年基測二",
          "image": null,
          "stem": "上個月全校做健康檢查，其中阿國的血液報告中所列出的三種血球數目如附表。根據附表推測，阿國的下列何種生物功能最可能出現問題？",
          "table": {
            "headers": [
              "",
              "阿國的測量值（個/mm³）",
              "正常值（個/mm³）"
            ],
            "rows": [
              [
                "白血球",
                "6000",
                "4500-11000"
              ],
              [
                "紅血球",
                "520 萬",
                "450 萬-620 萬"
              ],
              [
                "血小板",
                "10 萬",
                "15 萬-40 萬"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 運輸養分",
              "isCorrect": false,
              "feedback": "養分主要由血漿運送，題目沒有提供血漿異常。"
            },
            {
              "id": "c2",
              "text": "🔍 運輸氧氣",
              "isCorrect": false,
              "feedback": "紅血球數量在正常範圍內。"
            },
            {
              "id": "c3",
              "text": "🔍 先把三種血球數量和正常值逐一對比",
              "isCorrect": true,
              "feedback": "抓到重點了！血小板10萬，低於正常下限15萬，凝血功能最可能受影響。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 運輸養分",
              "isCorrect": false,
              "feedback": "養分主要由血漿運送，題目沒有提供血漿異常。"
            },
            {
              "id": "B",
              "text": "(B) 運輸氧氣",
              "isCorrect": false,
              "feedback": "紅血球數量在正常範圍內。"
            },
            {
              "id": "C",
              "text": "(C) 幫助血液凝固",
              "isCorrect": true,
              "feedback": "血小板10萬，低於正常下限15萬，凝血功能最可能受影響。"
            },
            {
              "id": "D",
              "text": "(D) 抵抗細菌入侵",
              "isCorrect": false,
              "feedback": "負責防禦的白血球數量在表列正常範圍內。"
            }
          ],
          "coreNote": "血小板低凝血易受影響",
          "explanation": "阿國健檢只有「血小板」數量低於正常值，血小板負責凝血止血，所以幫助血液凝固的功能會出問題。"
        }
      ]
    },
    {
      "id": "up_ch3_u3",
      "title": "（三）動物運輸構造 — 2. 心臟",
      "defaultRequiredCount": 4,
      "focusTitle": "📖 講義重點整理（三）動物運輸構造 — 2. 心臟",
      "focusLines": [
        "2.心臟",
        "   I.{{靜脈}}接{{心房}}; {{動脈}}接{{心室}}",
        "   II.左(左心室)出右進(右心房):體循環",
        "     {{右}}(右心室)出左進(左{{心房}}):肺循環",
        "   III.血液: {{靜脈}} → {{心房}} → {{心室}} → {{動脈}}",
        "   IV. {{左}}：充氧、{{右}}：缺氧",
        "上面開房間，進(靜)房",
        "下面聊心事(室)，心動，會出事",
        "註:體循環血液回流先至{{右心房}}"
      ],
      "questions": [
        {
          "id": "q1",
          "source": "100年基測二",
          "image": "images/up_ch3/u3_q1.png",
          "stem": "右圖為人體血液循環系統的示意圖，箭頭表示血液流動的方向，下列相關敘述，何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 沿箭頭找由肺回到心臟的管道",
              "isCorrect": true,
              "feedback": "抓到重點了！丙的血由肺流回左心房，是肺靜脈。"
            },
            {
              "id": "c2",
              "text": "🔍 甲為左心房",
              "isCorrect": false,
              "feedback": "甲將血送往肺，是右心室。"
            },
            {
              "id": "c3",
              "text": "🔍 乙為右心房",
              "isCorrect": false,
              "feedback": "乙接收從肺回流的血，是左心房。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲為左心房",
              "isCorrect": false,
              "feedback": "甲將血送往肺，是右心室。"
            },
            {
              "id": "B",
              "text": "(B) 乙為右心房",
              "isCorrect": false,
              "feedback": "乙接收從肺回流的血，是左心房。"
            },
            {
              "id": "C",
              "text": "(C) 丙為肺靜脈",
              "isCorrect": true,
              "feedback": "丙的血由肺流回左心房，是肺靜脈。"
            },
            {
              "id": "D",
              "text": "(D) 丁為肺動脈",
              "isCorrect": false,
              "feedback": "丁由左心室把血送往全身，是主動脈。"
            }
          ],
          "coreNote": "肺回心的血走肺靜脈",
          "explanation": "血液流進心房、流出心室：甲是右心室、乙是左心房、丙是從肺臟回來的「肺靜脈」、丁是主動脈。"
        },
        {
          "id": "q2",
          "source": "92年基測一",
          "image": "images/up_ch3/u3_q2.png",
          "stem": "下圖為心臟及血管示意圖，下列敘述何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 心臟收縮，血液由丁→d，甲→a",
              "isCorrect": false,
              "feedback": "a與d都把血送入心房，箭頭寫反了。"
            },
            {
              "id": "c2",
              "text": "🔍 舒張時追蹤兩條靜脈流入心房的方向",
              "isCorrect": true,
              "feedback": "抓到重點了！a入甲、d入丁，都是血從靜脈回到心房。"
            },
            {
              "id": "c3",
              "text": "🔍 心臟收縮，血液由甲→a，丙→c",
              "isCorrect": false,
              "feedback": "丙可把血送入c，但甲不會把血送回a。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 心臟收縮，血液由丁→d，甲→a",
              "isCorrect": false,
              "feedback": "a與d都把血送入心房，箭頭寫反了。"
            },
            {
              "id": "B",
              "text": "(B) 心臟收縮，血液由甲→a，丙→c",
              "isCorrect": false,
              "feedback": "丙可把血送入c，但甲不會把血送回a。"
            },
            {
              "id": "C",
              "text": "(C) 心臟舒張，血液由a→甲，d→丁",
              "isCorrect": true,
              "feedback": "a入甲、d入丁，都是血從靜脈回到心房。"
            },
            {
              "id": "D",
              "text": "(D) 心臟舒張，血液由c→丙，b→乙",
              "isCorrect": false,
              "feedback": "c與b是由心室送出血液的動脈。"
            }
          ],
          "coreNote": "心舒張靜脈血回心房",
          "explanation": "心臟舒張時，血液從靜脈流回心房：a（肺靜脈）→甲（左心房）、d（大靜脈）→丁（右心房）。"
        },
        {
          "id": "q3",
          "source": "107年會考",
          "image": "images/up_ch3/u3_q3.png",
          "stem": "附圖為人體注射藥劑的部位示意圖，關於藥劑從甲部位或乙部位注入人體的靜脈後，經由血液循環最先進入心臟腔室的敘述，下列何者最合理？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 甲、乙部位的藥劑皆先進入左心房",
              "isCorrect": false,
              "feedback": "左心房主要接收由肺回來的血。"
            },
            {
              "id": "c2",
              "text": "🔍 甲部位的藥劑先進入右心房，乙部位的藥劑先進入左心房",
              "isCorrect": false,
              "feedback": "乙雖位於另一手，仍沿體靜脈回右心房。"
            },
            {
              "id": "c3",
              "text": "🔍 手臂的靜脈血都屬體循環回流",
              "isCorrect": true,
              "feedback": "抓到重點了！兩手藥劑都經上大靜脈先進入右心房。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲、乙部位的藥劑皆先進入右心房",
              "isCorrect": true,
              "feedback": "兩手藥劑都經上大靜脈先進入右心房。"
            },
            {
              "id": "B",
              "text": "(B) 甲、乙部位的藥劑皆先進入左心房",
              "isCorrect": false,
              "feedback": "左心房主要接收由肺回來的血。"
            },
            {
              "id": "C",
              "text": "(C) 甲部位的藥劑先進入右心房，乙部位的藥劑先進入左心房",
              "isCorrect": false,
              "feedback": "乙雖位於另一手，仍沿體靜脈回右心房。"
            },
            {
              "id": "D",
              "text": "(D) 甲部位的藥劑先進入左心房，乙部位的藥劑先進入右心房",
              "isCorrect": false,
              "feedback": "甲的體靜脈血也先進右心房。"
            }
          ],
          "coreNote": "兩手靜脈先回右心房",
          "explanation": "不管從左手（甲）還是右手（乙）的靜脈打針，藥物都會順著上大靜脈先流回心臟的「右心房」。"
        },
        {
          "id": "q4",
          "source": "103年會考",
          "image": "images/up_ch3/u3_q4.png",
          "stem": "右圖是人體血液循環所流經的部分構造示意圖，圖中的乙為心臟，丁為肝臟。根據附圖，若只考慮甲、乙、丙、丁四構造，將血液從丁流到丙所經過的構造都依序列出，則下列何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 肝臟到手臂必須先回心臟並經肺循環",
              "isCorrect": true,
              "feedback": "抓到重點了！丁回乙右側，經甲換氣，再回乙左側送往丙。"
            },
            {
              "id": "c2",
              "text": "🔍 丁→乙→丙",
              "isCorrect": false,
              "feedback": "少了從心臟到肺再回心臟的路段。"
            },
            {
              "id": "c3",
              "text": "🔍 丁→甲→丙",
              "isCorrect": false,
              "feedback": "肝血要先回右心，不能直接進肺。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 丁→乙→丙",
              "isCorrect": false,
              "feedback": "少了從心臟到肺再回心臟的路段。"
            },
            {
              "id": "B",
              "text": "(B) 丁→甲→丙",
              "isCorrect": false,
              "feedback": "肝血要先回右心，不能直接進肺。"
            },
            {
              "id": "C",
              "text": "(C) 丁→乙→甲→乙→丙",
              "isCorrect": true,
              "feedback": "丁回乙右側，經甲換氣，再回乙左側送往丙。"
            },
            {
              "id": "D",
              "text": "(D) 丁→甲→乙→甲→丙",
              "isCorrect": false,
              "feedback": "先回心再到肺，肺換氣後也須先回心。"
            }
          ],
          "coreNote": "肝回右心經肺再到手",
          "explanation": "肝臟（丁）缺氧血先回心臟（乙）右半邊→送肺臟（甲）換氧→回心臟（乙）左半邊→打出去送右手臂（丙）。"
        },
        {
          "id": "q5",
          "source": "110年會考",
          "image": null,
          "stem": "小平心臟內的某一個瓣膜不能完全閉合，當他的心室收縮時，其心臟內的充氧血會逆流回心房。根據上述，推測此閉合不全的瓣膜最可能位於下列何處？ （註：充氧血為含氧氣較多的血液）",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 右心房和右心室之間",
              "isCorrect": false,
              "feedback": "右半心臟正常裝的是含氧較少的血。"
            },
            {
              "id": "c2",
              "text": "🔍 「充氧血、心室收縮、回到心房」定位左房室瓣",
              "isCorrect": true,
              "feedback": "抓到重點了！左房室瓣關不緊，收縮時左心室的血就會回到左心房。"
            },
            {
              "id": "c3",
              "text": "🔍 肺靜脈和左心房之間",
              "isCorrect": false,
              "feedback": "逆流起點是左心室，須先經過房室之間。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 左心房和左心室之間",
              "isCorrect": true,
              "feedback": "左房室瓣關不緊，收縮時左心室的血就會回到左心房。"
            },
            {
              "id": "B",
              "text": "(B) 右心房和右心室之間",
              "isCorrect": false,
              "feedback": "右半心臟正常裝的是含氧較少的血。"
            },
            {
              "id": "C",
              "text": "(C) 肺靜脈和左心房之間",
              "isCorrect": false,
              "feedback": "逆流起點是左心室，須先經過房室之間。"
            },
            {
              "id": "D",
              "text": "(D) 大靜脈和右心房之間。",
              "isCorrect": false,
              "feedback": "大靜脈接右心房，與左心室逆流不符。"
            }
          ],
          "coreNote": "充氧逆流查左房室瓣",
          "explanation": "心臟左半邊裝「充氧血」；心室收縮時充氧血逆流回心房，代表「左心房和左心室之間」的瓣膜閉合不全。"
        },
        {
          "id": "q6",
          "source": "111年會考",
          "image": null,
          "stem": "附表為某人體心臟內甲、乙兩個心室的血液中O2含量，根據此表，推測此兩心室所連接的血管，下列敘述何者最合理？",
          "table": {
            "headers": [
              "心室代號",
              "O₂含量（mL/100 mL）"
            ],
            "rows": [
              [
                "甲",
                "19.8"
              ],
              [
                "乙",
                "15.2"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 甲與大靜脈連接",
              "isCorrect": false,
              "feedback": "大靜脈回流到右心房，沒有直接接心室。"
            },
            {
              "id": "c2",
              "text": "🔍 甲與肺靜脈連接",
              "isCorrect": false,
              "feedback": "肺靜脈回流到左心房，沒有直接接心室。"
            },
            {
              "id": "c3",
              "text": "🔍 氧含量較低的心室是右心室",
              "isCorrect": true,
              "feedback": "抓到重點了！含氧較低的乙是右心室，連接肺動脈。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲與大靜脈連接",
              "isCorrect": false,
              "feedback": "大靜脈回流到右心房，沒有直接接心室。"
            },
            {
              "id": "B",
              "text": "(B) 甲與肺靜脈連接",
              "isCorrect": false,
              "feedback": "肺靜脈回流到左心房，沒有直接接心室。"
            },
            {
              "id": "C",
              "text": "(C) 乙與主動脈連接",
              "isCorrect": false,
              "feedback": "主動脈連接含氧較高的左心室甲。"
            },
            {
              "id": "D",
              "text": "(D) 乙與肺動脈連接。",
              "isCorrect": true,
              "feedback": "含氧較低的乙是右心室，連接肺動脈。"
            }
          ],
          "coreNote": "右心室低氧接肺動脈",
          "explanation": "心室接動脈；乙心室氧氣含量較低（15.2），代表它是「右心室」，連接把缺氧血送去肺部的「肺動脈」。"
        }
      ]
    },
    {
      "id": "up_ch3_u4",
      "title": "（四）動物運輸構造 — 3. 血管",
      "defaultRequiredCount": 5,
      "focusTitle": "📖 講義重點整理（四）動物運輸構造 — 3. 血管",
      "focusLines": [
        "3.血管",
        " I.血管方向 : {{動脈}} → {{微血管}} → {{靜脈}}",
        "II.{{壓力}} : {{動脈}} >  {{微血管}} >   {{靜脈}}",
        "III.含氧量 : {{動脈}} >  {{微血管}} >   {{靜脈}}    例外:{{肺靜脈}} > {{肺動脈}}",
        "IV.{{動脈}} : 脈搏、{{微血管}}: 物質交換、{{靜脈}} : 回流回心臟，止血帶綁住，會導致靜脈浮起來"
      ],
      "questions": [
        {
          "id": "q1",
          "source": "102年基測",
          "image": "images/up_ch3/u4_q1.png",
          "stem": "已知血液離開心臟後，直接進入甲血管，然後流經乙血管，再由丙血管流回心臟，各血管內血液中O2的含量如圖所示。若乙血管是物質交換的場所，則甲、丙對應的血管名稱，下列何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 血流經乙時氧上升，對應肺部換氣",
              "isCorrect": true,
              "feedback": "抓到重點了！甲由心臟向肺送血，是肺動脈。"
            },
            {
              "id": "c2",
              "text": "🔍 甲是肺靜脈",
              "isCorrect": false,
              "feedback": "肺靜脈是離開肺、回到心臟的丙。"
            },
            {
              "id": "c3",
              "text": "🔍 丙是主動脈",
              "isCorrect": false,
              "feedback": "主動脈由心臟把血送出；丙是回流。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲是肺動脈",
              "isCorrect": true,
              "feedback": "甲由心臟向肺送血，是肺動脈。"
            },
            {
              "id": "B",
              "text": "(B) 甲是肺靜脈",
              "isCorrect": false,
              "feedback": "肺靜脈是離開肺、回到心臟的丙。"
            },
            {
              "id": "C",
              "text": "(C) 丙是主動脈",
              "isCorrect": false,
              "feedback": "主動脈由心臟把血送出；丙是回流。"
            },
            {
              "id": "D",
              "text": "(D) 丙是大靜脈",
              "isCorrect": false,
              "feedback": "這段上升發生於肺，回流管道應為肺靜脈。"
            }
          ],
          "coreNote": "肺微血管換氣氧升高",
          "explanation": "流經乙血管後氧氣含量大幅上升，代表乙是「肺部微血管」；離開心臟的是甲（肺動脈），流回心臟的是丙（肺靜脈）。"
        },
        {
          "id": "q2",
          "source": "98年基測一",
          "image": "images/up_ch3/u4_q2.png",
          "stem": "小賢複習課程內容時，以人體血液運輸及氣體交換的概念，推估肺動脈、肺靜脈、肝動脈及肝靜脈中，O2含量的高低，並作成附圖。但老師認為此圖有錯誤，下列何者可能是老師的理由？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 O2含量在肺動脈與肝動脈應該相同",
              "isCorrect": false,
              "feedback": "肺動脈是低氧血，肝動脈是充氧血。"
            },
            {
              "id": "c2",
              "text": "🔍 比較血進肺換氣前後的含氧量",
              "isCorrect": true,
              "feedback": "抓到重點了！肺部換氣後血液增氧，肺靜脈含氧比肺動脈高。"
            },
            {
              "id": "c3",
              "text": "🔍 O2含量在肺靜脈與肝靜脈應該相同",
              "isCorrect": false,
              "feedback": "肺靜脈含氧量通常比肝靜脈高。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) O2含量在肺動脈與肝動脈應該相同",
              "isCorrect": false,
              "feedback": "肺動脈是低氧血，肝動脈是充氧血。"
            },
            {
              "id": "B",
              "text": "(B) O2含量在肺靜脈與肝靜脈應該相同",
              "isCorrect": false,
              "feedback": "肺靜脈含氧量通常比肝靜脈高。"
            },
            {
              "id": "C",
              "text": "(C) O2含量在肺動脈內應較肺靜脈內低",
              "isCorrect": true,
              "feedback": "肺部換氣後血液增氧，肺靜脈含氧比肺動脈高。"
            },
            {
              "id": "D",
              "text": "(D) O2含量在肝動脈內應較肝靜脈內低",
              "isCorrect": false,
              "feedback": "肝組織消耗氧氣，肝動脈通常比肝靜脈富氧。"
            }
          ],
          "coreNote": "肺動脈低氧靜脈高氧",
          "explanation": "肺循環是例外！肺動脈流缺氧血、肺靜脈流充氧血，所以「肺動脈的 O2 含量應該比肺靜脈低」。"
        },
        {
          "id": "q3",
          "source": "96年基測一",
          "image": null,
          "stem": "有關動脈與靜脈的比較，下列敘述何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 動脈壁的厚度皆較小",
              "isCorrect": false,
              "feedback": "同級動脈通常比靜脈管壁厚。"
            },
            {
              "id": "c2",
              "text": "🔍 動脈血的氧濃度皆較大",
              "isCorrect": false,
              "feedback": "肺動脈運送含氧量較少的血。"
            },
            {
              "id": "c3",
              "text": "🔍 辨別動靜脈的依據是血流方向",
              "isCorrect": true,
              "feedback": "抓到重點了！動脈把血帶離心臟，靜脈把血帶回心臟。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 動脈壁的厚度皆較小",
              "isCorrect": false,
              "feedback": "同級動脈通常比靜脈管壁厚。"
            },
            {
              "id": "B",
              "text": "(B) 動脈血的氧濃度皆較大",
              "isCorrect": false,
              "feedback": "肺動脈運送含氧量較少的血。"
            },
            {
              "id": "C",
              "text": "(C) 靜脈血的二氧化碳濃度皆較大",
              "isCorrect": false,
              "feedback": "肺部排出二氧化碳後，肺靜脈血的二氧化碳較低。"
            },
            {
              "id": "D",
              "text": "(D) 動脈血皆流離心臟，靜脈血皆流向心臟",
              "isCorrect": true,
              "feedback": "動脈把血帶離心臟，靜脈把血帶回心臟。"
            }
          ],
          "coreNote": "離心叫動脈回心靜脈",
          "explanation": "動脈定義是「把血帶離心臟」、靜脈定義是「把血帶回心臟」；肺動脈缺氧、肺靜脈充氧，並非所有動脈都高氧。"
        },
        {
          "id": "q4",
          "source": "104年會考",
          "image": "images/up_ch3/u4_q4.png",
          "stem": "附圖為人體內甲、乙兩種器官各自的動脈及靜脈血液中氧氣含量之示意圖。根據此圖推測，紅血球從獲得氧氣到釋出氧氣的運輸過程中，有關血液流經甲、乙及心臟的途徑，下列何者最合理？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 乙的靜脈含氧上升，甲的靜脈含氧下降",
              "isCorrect": true,
              "feedback": "抓到重點了！乙取得氧後先回心臟，再被送到甲釋出氧。"
            },
            {
              "id": "c2",
              "text": "🔍 甲→心臟→乙",
              "isCorrect": false,
              "feedback": "甲釋出氧，乙取得氧，順序反了。"
            },
            {
              "id": "c3",
              "text": "🔍 甲→乙→心臟",
              "isCorrect": false,
              "feedback": "從甲到乙也須先回心，且題目是從取氧開始。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲→心臟→乙",
              "isCorrect": false,
              "feedback": "甲釋出氧，乙取得氧，順序反了。"
            },
            {
              "id": "B",
              "text": "(B) 甲→乙→心臟",
              "isCorrect": false,
              "feedback": "從甲到乙也須先回心，且題目是從取氧開始。"
            },
            {
              "id": "C",
              "text": "(C) 乙→心臟→甲",
              "isCorrect": true,
              "feedback": "乙取得氧後先回心臟，再被送到甲釋出氧。"
            },
            {
              "id": "D",
              "text": "(D) 乙→甲→心臟",
              "isCorrect": false,
              "feedback": "乙的血要先回心臟，才能流向甲。"
            }
          ],
          "coreNote": "肺取氧回心再送組織",
          "explanation": "乙器官靜脈氧氣變高是「肺臟」；甲器官靜脈氧氣變低是身體其他器官。紅血球路徑為乙（肺）→心臟→甲（器官）。"
        },
        {
          "id": "q5",
          "source": "98年基測二",
          "image": "images/up_ch3/u4_q5.png",
          "stem": "附圖為手臂血管中血液流動的示意圖，圖中的箭頭代表血液的流動方向，甲、乙、丙分別為三種不同的血管，下列相關敘述何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 乙會收縮並產生脈搏",
              "isCorrect": false,
              "feedback": "乙是微血管，手臂可摸到的脈搏在動脈。"
            },
            {
              "id": "c2",
              "text": "🔍 沿箭頭辨認動脈、微血管與靜脈",
              "isCorrect": true,
              "feedback": "抓到重點了！二氧化碳從組織進入乙，隨血流匯入丙，因此丙較多。"
            },
            {
              "id": "c3",
              "text": "🔍 丙為物質交換的場所",
              "isCorrect": false,
              "feedback": "丙是靜脈，物質交換主要發生在乙。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 乙會收縮並產生脈搏",
              "isCorrect": false,
              "feedback": "乙是微血管，手臂可摸到的脈搏在動脈。"
            },
            {
              "id": "B",
              "text": "(B) 丙為物質交換的場所",
              "isCorrect": false,
              "feedback": "丙是靜脈，物質交換主要發生在乙。"
            },
            {
              "id": "C",
              "text": "(C) 甲所含的葡萄糖量比乙、丙少",
              "isCorrect": false,
              "feedback": "甲在交換前，葡萄糖未被附近組織消耗。"
            },
            {
              "id": "D",
              "text": "(D) 丙所含的二氧化碳量比甲、乙多",
              "isCorrect": true,
              "feedback": "二氧化碳從組織進入乙，隨血流匯入丙，因此丙較多。"
            }
          ],
          "coreNote": "組織排碳靜脈血較多",
          "explanation": "血液由甲（動脈）經乙（微血管）流向丙（靜脈）。組織細胞產生的二氧化碳進入微血管，沿途累積後隨丙回流，因此丙的二氧化碳量比甲、乙高。"
        },
        {
          "id": "q6",
          "source": "95年基測二",
          "image": null,
          "stem": "下列關於人體血液循環系統功能的敘述，何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 靜脈負責進行物質的交換",
              "isCorrect": false,
              "feedback": "物質交換主要在微血管。"
            },
            {
              "id": "c2",
              "text": "🔍 紅血球主要負責養分的運送",
              "isCorrect": false,
              "feedback": "紅血球主要運氧，養分主要由血漿運送。"
            },
            {
              "id": "c3",
              "text": "🔍 瓣膜靠壓差開閉，維持單向流動",
              "isCorrect": true,
              "feedback": "抓到重點了！瓣膜能在血液要逆流時關閉。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 瓣膜可防止血液逆流",
              "isCorrect": true,
              "feedback": "瓣膜能在血液要逆流時關閉。"
            },
            {
              "id": "B",
              "text": "(B) 靜脈負責進行物質的交換",
              "isCorrect": false,
              "feedback": "物質交換主要在微血管。"
            },
            {
              "id": "C",
              "text": "(C) 紅血球主要負責養分的運送",
              "isCorrect": false,
              "feedback": "紅血球主要運氧，養分主要由血漿運送。"
            },
            {
              "id": "D",
              "text": "(D) 心臟收縮時可壓迫血液流入靜脈",
              "isCorrect": false,
              "feedback": "心室收縮把血送進動脈。"
            }
          ],
          "coreNote": "瓣膜擋住血液倒流",
          "explanation": "瓣膜隨兩側壓差開閉，維持血液單向流動。心房與心室之間、心室與動脈之間，以及部分靜脈有瓣膜。"
        },
        {
          "id": "q7",
          "source": "95年基測一",
          "image": "images/up_ch3/u4_q7.png",
          "stem": "小祥用一條塑膠管綁住左手上臂，如附圖所示，結果發現a血管變得不明顯，而b血管浮現，則下列敘述何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 綁帶使靜脈回心受阻，辨認浮起的血管",
              "isCorrect": true,
              "feedback": "抓到重點了！b回流受阻而浮起，是靜脈，a是動脈。"
            },
            {
              "id": "c2",
              "text": "🔍 a為靜脈，b為動脈",
              "isCorrect": false,
              "feedback": "b是血液回流受阻而顯現的靜脈。"
            },
            {
              "id": "c3",
              "text": "🔍 a和b皆為動脈",
              "isCorrect": false,
              "feedback": "b的變化符合回流靜脈受阻。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) a為動脈，b為靜脈",
              "isCorrect": true,
              "feedback": "b回流受阻而浮起，是靜脈，a是動脈。"
            },
            {
              "id": "B",
              "text": "(B) a為靜脈，b為動脈",
              "isCorrect": false,
              "feedback": "b是血液回流受阻而顯現的靜脈。"
            },
            {
              "id": "C",
              "text": "(C) a和b皆為動脈",
              "isCorrect": false,
              "feedback": "b的變化符合回流靜脈受阻。"
            },
            {
              "id": "D",
              "text": "(D) a和b皆為靜脈",
              "isCorrect": false,
              "feedback": "a所示的是供血的動脈，並未像b一樣因回流受阻而浮起。"
            }
          ],
          "coreNote": "靜脈回流受阻會浮起",
          "explanation": "綁住上臂後，流向手掌的「動脈（a）」被壓住不明顯，流回心臟的「靜脈（b）」血液塞車浮現出來。"
        },
        {
          "id": "q8",
          "source": "112年會考",
          "image": "images/up_ch3/u4_q8.png",
          "stem": "阿芳利用複式顯微鏡觀察小魚尾鰭內血液流動的方向，所觀察到的視野影像如附圖所示，圖中的箭頭表示血液流動方向。若將培養皿往左緩慢地移動，則在視野中依序消失的血管，應為下列何者？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 小動脈、微血管、小靜脈",
              "isCorrect": false,
              "feedback": "從左邊數是血流順序，但本題問先移出哪一側。"
            },
            {
              "id": "c2",
              "text": "🔍 培養皿向左，影像向右，從視野右邊消失",
              "isCorrect": true,
              "feedback": "抓到重點了！右側小靜脈先出視野，接著微血管、左側小動脈。"
            },
            {
              "id": "c3",
              "text": "🔍 小動脈、小靜脈、微血管",
              "isCorrect": false,
              "feedback": "小動脈位於左側，影像右移時最後才消失。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 小動脈、微血管、小靜脈",
              "isCorrect": false,
              "feedback": "從左邊數是血流順序，但本題問先移出哪一側。"
            },
            {
              "id": "B",
              "text": "(B) 小動脈、小靜脈、微血管",
              "isCorrect": false,
              "feedback": "小動脈位於左側，影像右移時最後才消失。"
            },
            {
              "id": "C",
              "text": "(C) 小靜脈、微血管、小動脈",
              "isCorrect": true,
              "feedback": "右側小靜脈先出視野，接著微血管、左側小動脈。"
            },
            {
              "id": "D",
              "text": "(D) 小靜脈、小動脈、微血管。",
              "isCorrect": false,
              "feedback": "微血管在中間，比左側的小動脈先移出。"
            }
          ],
          "coreNote": "標本左移影像就右移",
          "explanation": "血液由左流向右（小動脈→微血管→小靜脈）；複式顯微鏡影像相反，培養皿往左移、畫面往右移，右邊的小靜脈先消失。"
        },
        {
          "id": "q9",
          "source": "93年基測二",
          "image": null,
          "stem": "微血管為血液與細胞間物質交換的場所，這是因為微血管具有下列何種特質？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 管壁細胞上有許多小孔",
              "isCorrect": false,
              "feedback": "有些微血管具有小孔，單層管壁才是共同特徵。"
            },
            {
              "id": "c2",
              "text": "🔍 管壁較有彈性",
              "isCorrect": false,
              "feedback": "彈性較明顯是動脈管壁的特色。"
            },
            {
              "id": "c3",
              "text": "🔍 管壁薄可縮短血液與組織液的交換距離",
              "isCorrect": true,
              "feedback": "抓到重點了！單層內皮細胞使管壁薄，利於物質交換。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 管壁細胞上有許多小孔",
              "isCorrect": false,
              "feedback": "有些微血管具有小孔，單層管壁才是共同特徵。"
            },
            {
              "id": "B",
              "text": "(B) 僅由單一層細胞構成",
              "isCorrect": true,
              "feedback": "單層內皮細胞使管壁薄，利於物質交換。"
            },
            {
              "id": "C",
              "text": "(C) 管壁較有彈性",
              "isCorrect": false,
              "feedback": "彈性較明顯是動脈管壁的特色。"
            },
            {
              "id": "D",
              "text": "(D) 管徑較粗。",
              "isCorrect": false,
              "feedback": "微血管管徑很小。"
            }
          ],
          "coreNote": "微血管單層便於交換",
          "explanation": "微血管管壁只有「單一層細胞」構成，非常薄，最有利於血液和組織細胞進行氣體與養分交換。"
        },
        {
          "id": "q10",
          "source": "106年會考",
          "image": "images/up_ch3/u4_q10.png",
          "stem": "附圖為人體心臟、肝臟和腎臟之間血液循環的示意圖，箭頭代表血液流動的方向，甲、乙、丙及丁分別代表不同的血管。根據此圖的血液流動方向，分別比較甲和乙、丙和丁血液中的尿素濃度，下列何者最合理？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 照箭頭辨認流出肝與流出腎的血",
              "isCorrect": true,
              "feedback": "抓到重點了！甲是肝流出、丙是腎流出，因此甲＞乙且丙＜丁。"
            },
            {
              "id": "c2",
              "text": "🔍 甲＜乙，丙＜丁",
              "isCorrect": false,
              "feedback": "腎的比較正確，肝產尿素使甲比乙高。"
            },
            {
              "id": "c3",
              "text": "🔍 甲＜乙，丙＞丁",
              "isCorrect": false,
              "feedback": "兩組都顛倒，肝流出較高、腎流出較低。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲＜乙，丙＜丁",
              "isCorrect": false,
              "feedback": "腎的比較正確，肝產尿素使甲比乙高。"
            },
            {
              "id": "B",
              "text": "(B) 甲＜乙，丙＞丁",
              "isCorrect": false,
              "feedback": "兩組都顛倒，肝流出較高、腎流出較低。"
            },
            {
              "id": "C",
              "text": "(C) 甲＞乙，丙＜丁",
              "isCorrect": true,
              "feedback": "甲是肝流出、丙是腎流出，因此甲＞乙且丙＜丁。"
            },
            {
              "id": "D",
              "text": "(D) 甲＞乙，丙＞丁。",
              "isCorrect": false,
              "feedback": "肝的比較正確，丙為腎流出，應比丁低。"
            }
          ],
          "coreNote": "肝產尿素腎移除尿素",
          "explanation": "肝臟把氨變成尿素放進血液，離開肝臟（甲）尿素升高（甲＞乙）；腎臟過濾尿素做成尿液，離開腎臟（丙）尿素降低（丙＜丁）。"
        }
      ]
    },
    {
      "id": "up_ch3_u5",
      "title": "（五）動物運輸構造 — 4. 淋巴管",
      "defaultRequiredCount": 2,
      "focusTitle": "📖 講義重點整理（五）動物運輸構造 — 4. 淋巴管",
      "focusLines": [
        "動物運輸構造",
        "4.{{淋巴管}}",
        "I.微血管　→　組織　→　{{淋巴}}管　→　{{靜脈}}",
        "紅血球　　{{血漿}}　　{{組織液}}　　{{淋巴}}(液)",
        "II.淋巴管最後會匯集到{{靜脈}}，回到心臟({{右心房}})"
      ],
      "questions": [
        {
          "id": "q1",
          "source": "105年會考",
          "image": "images/up_ch3/u5_q1.png",
          "stem": "附圖為人體血液循環和淋巴循環的部分示意圖，甲、乙和丙為不同的管道名稱，圖中 → 代表液體的流動方向， ⇢ 代表物質由微血管滲出。根據此圖判斷，甲、乙和丙內有無紅血球的敘述，何者最合理？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 僅甲、乙有",
              "isCorrect": false,
              "feedback": "乙是淋巴管，丙是血管。"
            },
            {
              "id": "c2",
              "text": "🔍 先辨認從微血管滲出後進入的淋巴管乙",
              "isCorrect": true,
              "feedback": "抓到重點了！甲、丙屬血管，乙是淋巴管，正常情況下沒有紅血球。"
            },
            {
              "id": "c3",
              "text": "🔍 甲、乙、丙皆有",
              "isCorrect": false,
              "feedback": "乙內是淋巴，正常情況下沒有紅血球。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 僅甲、乙有",
              "isCorrect": false,
              "feedback": "乙是淋巴管，丙是血管。"
            },
            {
              "id": "B",
              "text": "(B) 僅甲、丙有",
              "isCorrect": true,
              "feedback": "甲、丙屬血管，乙是淋巴管，正常情況下沒有紅血球。"
            },
            {
              "id": "C",
              "text": "(C) 甲、乙、丙皆有",
              "isCorrect": false,
              "feedback": "乙內是淋巴，正常情況下沒有紅血球。"
            },
            {
              "id": "D",
              "text": "(D) 甲、乙、丙皆沒有",
              "isCorrect": false,
              "feedback": "甲與丙都是血管，內有紅血球。"
            }
          ],
          "coreNote": "紅血球留在血管裡",
          "explanation": "甲與丙分別是靜脈與動脈，兩者內皆有紅血球。血漿中的部分液體由微血管滲出成為組織液，進入乙（淋巴管）後稱為淋巴，正常情況下不含紅血球。"
        },
        {
          "id": "q2",
          "source": "90基測題本二",
          "image": null,
          "stem": "阿南的腳被生鏽小刀割傷後，因傷口處理不當，幾天後發現自己腹股溝出現一個小硬塊，甚為擔心，此一硬塊最有可能為下列何者？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 疝氣",
              "isCorrect": false,
              "feedback": "疝氣由組織突出造成，題述時間與感染反應更相符。"
            },
            {
              "id": "c2",
              "text": "🔍 惡性腫瘤",
              "isCorrect": false,
              "feedback": "傷後數日出現鄰近引流區腫塊，先考慮淋巴結免疫反應。"
            },
            {
              "id": "c3",
              "text": "🔍 把腳部傷口與引流區的腹股溝連起來",
              "isCorrect": true,
              "feedback": "抓到重點了！腳部感染可引起腹股溝淋巴結反應性腫大。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 疝氣",
              "isCorrect": false,
              "feedback": "疝氣由組織突出造成，題述時間與感染反應更相符。"
            },
            {
              "id": "B",
              "text": "(B) 惡性腫瘤",
              "isCorrect": false,
              "feedback": "傷後數日出現鄰近引流區腫塊，先考慮淋巴結免疫反應。"
            },
            {
              "id": "C",
              "text": "(C) 內出血之血塊",
              "isCorrect": false,
              "feedback": "局部血塊通常出現在受傷附近，非此題所示的引流區。"
            },
            {
              "id": "D",
              "text": "(D) 腫脹的淋巴結。",
              "isCorrect": true,
              "feedback": "腳部感染可引起腹股溝淋巴結反應性腫大。"
            }
          ],
          "coreNote": "腳部感染可腫淋巴結",
          "explanation": "腳部傷口細菌順著淋巴管流到腹股溝的「淋巴結」，白血球聚集對抗病菌造成淋巴結發炎腫脹。"
        }
      ]
    },
    {
      "id": "up_ch3_u6",
      "title": "（六）人體防禦作用（三道防線）",
      "defaultRequiredCount": 4,
      "focusTitle": "📖 講義重點整理（六）人體防禦作用（三道防線）",
      "focusLines": [
        "(六) 人體防禦作用（三道防線）"
      ],
      "focusTable": {
        "headers": [],
        "rows": [
          [
            "第 1 道防線",
            "皮膚、黏膜（物理阻隔、分泌物殺菌）",
            "非專一性防禦"
          ],
          [
            "第 2 道防線",
            "發炎反應（紅、腫、熱、痛）、吞噬作用（白血球）",
            ""
          ],
          [
            "第 3 道防線",
            "淋巴球 → {{專一性、記憶性}}（{{疫苗}}原理）",
            "{{專一性防禦}}"
          ]
        ]
      },
      "questions": [
        {
          "id": "q1",
          "source": "模擬會考素養題",
          "image": null,
          "stem": "小華在打籃球時不慎擦傷膝蓋，傷口周圍很快出現「紅、腫、熱、痛」的現象，同時白血球聚集到傷口處將入侵的細菌吞噬。關於此過程的敘述，下列何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 紅腫熱痛與吞噬屬先天免疫",
              "isCorrect": true,
              "feedback": "抓到重點了！微血管擴張、血流增加是發炎的一部分，也伴隨通透性增加。"
            },
            {
              "id": "c2",
              "text": "🔍 此反應具有高度專一性，僅針對特定種類的細菌作用",
              "isCorrect": false,
              "feedback": "發炎與吞噬作用屬非專一性防禦。"
            },
            {
              "id": "c3",
              "text": "🔍 此過程屬於人體的第 1 道防線，主要由皮膚與黏膜負責",
              "isCorrect": false,
              "feedback": "病原體已越過皮膚，反應屬第二道防線。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 此反應具有高度專一性，僅針對特定種類的細菌作用",
              "isCorrect": false,
              "feedback": "發炎與吞噬作用屬非專一性防禦。"
            },
            {
              "id": "B",
              "text": "(B) 此過程屬於人體的第 1 道防線，主要由皮膚與黏膜負責",
              "isCorrect": false,
              "feedback": "病原體已越過皮膚，反應屬第二道防線。"
            },
            {
              "id": "C",
              "text": "(C) 「紅、腫、熱、痛」是因為微血管擴張、血流量增加所引起",
              "isCorrect": true,
              "feedback": "微血管擴張、血流增加是發炎的一部分，也伴隨通透性增加。"
            },
            {
              "id": "D",
              "text": "(D) 傷口癒合後，人體對該種細菌即產生終生免疫的記憶性。",
              "isCorrect": false,
              "feedback": "傷口癒合本身不代表對該細菌有終生免疫。"
            }
          ],
          "coreNote": "發炎吞噬是第二防線",
          "explanation": "傷口發炎屬第二道防線。局部血管擴張、血流增加帶來紅與熱，血管通透性提高使液體進入組織而造成腫，發炎介質與腫脹可引起疼痛。白血球也會聚集並吞噬病原體。"
        },
        {
          "id": "q2",
          "source": "概念統整題",
          "image": null,
          "stem": "下列關於人體「第 1 道防線」與「第 2 道防線」的比較，何者錯誤？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 皮膚與黏膜既然能阻擋病原，因此屬於專一性防禦",
              "isCorrect": false,
              "feedback": "再看一次題幹問的是什麼。吞噬發生在病原體突破外部阻隔後，屬第二道，所以此敘述錯。"
            },
            {
              "id": "c2",
              "text": "🔍 病原體已入體才被吞噬",
              "isCorrect": true,
              "feedback": "抓到重點了！吞噬發生在病原體突破外部阻隔後，屬第二道，所以此敘述錯。"
            },
            {
              "id": "c3",
              "text": "🔍 第二道防線只作用在體外",
              "isCorrect": false,
              "feedback": "試著回到圖表或題幹找依據。吞噬發生在病原體突破外部阻隔後，屬第二道，所以此敘述錯。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 眼淚、唾液中的溶菌酶與胃酸殺菌皆屬於第 1 道防線",
              "isCorrect": false,
              "feedback": "眼淚、唾液與胃酸的化學防護屬第一道防線。"
            },
            {
              "id": "B",
              "text": "(B) 吞噬細胞吞噬病原體屬於第 1 道防線的物理阻隔",
              "isCorrect": true,
              "feedback": "吞噬發生在病原體突破外部阻隔後，屬第二道，所以此敘述錯。"
            },
            {
              "id": "C",
              "text": "(C) 第 1 道與第 2 道防線皆屬於「非專一性防禦」",
              "isCorrect": false,
              "feedback": "第一、二道防線皆屬非專一性防禦。"
            },
            {
              "id": "D",
              "text": "(D) 當病原體突破皮膚與黏膜進入體內時，第 2 道防線便會啟動。",
              "isCorrect": false,
              "feedback": "入侵體內後的發炎與吞噬屬第二道防線。"
            }
          ],
          "coreNote": "第一道阻隔第二道吞噬",
          "explanation": "吞噬細胞（白血球）吞噬病原體屬於第 2 道防線，而非第 1 道防線；第 1 道防線為皮膚與黏膜的物理阻隔及分泌物（胃酸、淚液、汗液等）殺菌。"
        },
        {
          "id": "q3",
          "source": "疫苗原理題",
          "image": null,
          "stem": "施打流感疫苗可以有效預防流行性感冒，下列關於疫苗預防疾病原理的敘述，何者最合理？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 疫苗可刺激皮膚加厚，阻止流感病毒進入人體",
              "isCorrect": false,
              "feedback": "疫苗的保護機制不靠皮膚加厚。"
            },
            {
              "id": "c2",
              "text": "🔍 疫苗能直接增強白血球的吞噬能力，消滅所有病毒",
              "isCorrect": false,
              "feedback": "疫苗誘發特異性反應，無法靠吞噬消滅所有病毒。"
            },
            {
              "id": "c3",
              "text": "🔍 疫苗訓練針對特定抗原的免疫反應",
              "isCorrect": true,
              "feedback": "抓到重點了！減毒或去活性疫苗可引發淋巴球的專一反應與記憶。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 疫苗可刺激皮膚加厚，阻止流感病毒進入人體",
              "isCorrect": false,
              "feedback": "疫苗的保護機制不靠皮膚加厚。"
            },
            {
              "id": "B",
              "text": "(B) 疫苗能直接增強白血球的吞噬能力，消滅所有病毒",
              "isCorrect": false,
              "feedback": "疫苗誘發特異性反應，無法靠吞噬消滅所有病毒。"
            },
            {
              "id": "C",
              "text": "(C) 疫苗屬於第 2 道防線，可引發全身性發炎反應來殺死病毒",
              "isCorrect": false,
              "feedback": "疫苗的保護主要來自第三道防線建立免疫記憶。"
            },
            {
              "id": "D",
              "text": "(D) 疫苗內含減弱或去活性的病原體，可刺激淋巴球產生專一性與記憶性。",
              "isCorrect": true,
              "feedback": "減毒或去活性疫苗可引發淋巴球的專一反應與記憶。"
            }
          ],
          "coreNote": "疫苗刺激專一免疫記憶",
          "explanation": "疫苗是利用減毒、死菌或病原體片段刺激人體的第 3 道防線（淋巴球），使人體產生針對該病原體的專一性防禦與記憶性，當真正病原體入侵時能快速反應。"
        },
        {
          "id": "q4",
          "source": "表格判讀題",
          "image": null,
          "stem": "下表為人體三道防線的比較整理，其中哪一項配對完全正確？",
          "table": {
            "headers": [
              "選項",
              "防線別",
              "主要執行構造或細胞",
              "防禦特性"
            ],
            "rows": [
              [
                "(A)",
                "第 1 道防線",
                "白血球",
                "非專一性防禦"
              ],
              [
                "(B)",
                "第 2 道防線",
                "皮膚、黏膜",
                "專一性防禦"
              ],
              [
                "(C)",
                "第 3 道防線",
                "淋巴球",
                "專一性、記憶性"
              ],
              [
                "(D)",
                "第 3 道防線",
                "吞噬細胞",
                "非專一性、無記憶性"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 第三道防線的辨識重點是淋巴球與免疫記憶",
              "isCorrect": true,
              "feedback": "抓到重點了！第三道防線由淋巴球主導，有專一性與記憶性。"
            },
            {
              "id": "c2",
              "text": "🔍 吞噬細胞負責第三道防線",
              "isCorrect": false,
              "feedback": "再看一次題幹問的是什麼。第三道防線由淋巴球主導，有專一性與記憶性。"
            },
            {
              "id": "c3",
              "text": "🔍 皮膚與黏膜具有免疫記憶",
              "isCorrect": false,
              "feedback": "試著回到圖表或題幹找依據。第三道防線由淋巴球主導，有專一性與記憶性。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 第 1 道防線｜白血球｜非專一性防禦",
              "isCorrect": false,
              "feedback": "第一道防線主要靠皮膚、黏膜與分泌物。"
            },
            {
              "id": "B",
              "text": "(B) 第 2 道防線｜皮膚、黏膜｜專一性防禦",
              "isCorrect": false,
              "feedback": "皮膚和黏膜是第一道防線，屬非專一性。"
            },
            {
              "id": "C",
              "text": "(C) 第 3 道防線｜淋巴球｜專一性、記憶性",
              "isCorrect": true,
              "feedback": "第三道防線由淋巴球主導，有專一性與記憶性。"
            },
            {
              "id": "D",
              "text": "(D) 第 3 道防線｜吞噬細胞｜非專一性、無記憶性",
              "isCorrect": false,
              "feedback": "吞噬細胞的非專一性吞噬是第二道防線。"
            }
          ],
          "coreNote": "淋巴球具專一和記憶",
          "explanation": "第 1 道防線為皮膚與黏膜（非專一性）；第 2 道防線為發炎反應與白血球吞噬作用（非專一性）；第 3 道防線為淋巴球主導，具有專一性與記憶性。"
        }
      ]
    },
    {
      "id": "up_ch3_u7",
      "title": "二、題組",
      "defaultRequiredCount": 8,
      "focusTitle": "📖 題組整合演練",
      "focusLines": [],
      "questions": [
        {
          "id": "q1",
          "groupTitle": "題組（一）植物莖的運輸構造",
          "subLabel": "題組(一) 第(1)題",
          "source": "111年會考",
          "image": "images/up_ch3/g1.png",
          "passage": "老師在介紹維管束植物體內的運輸構造時，繪製了某植物莖的切面示意圖，如附圖所示，並以甲、乙、丙及丁分別標示不同的構造。老師接著請 4 位同學上臺，各自寫出醣類與水在植物體內主要的運輸位置與方向，學生的作答結果如附表所示。",
          "stem": "(1) 根據附圖，推論此植物屬於下列何者？",
          "table": {
            "headers": [
              "同學／構造",
              "甲",
              "乙",
              "丙",
              "丁"
            ],
            "rows": [
              [
                "同學1",
                "醣類↓",
                "",
                "水↑",
                ""
              ],
              [
                "同學2",
                "",
                "",
                "醣類↓",
                "水↑"
              ],
              [
                "同學3",
                "",
                "水↑",
                "水↑",
                "醣類↓"
              ],
              [
                "同學4",
                "",
                "",
                "水↑",
                "醣類↓↑"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 藻類",
              "isCorrect": false,
              "feedback": "藻類沒有圖中的莖維管束。"
            },
            {
              "id": "c2",
              "text": "🔍 先看切面上的維管束是否排成一圈",
              "isCorrect": true,
              "feedback": "抓到重點了！切面呈環列，符合常見雙子葉植物的莖。"
            },
            {
              "id": "c3",
              "text": "🔍 蘚苔植物",
              "isCorrect": false,
              "feedback": "蘚苔植物沒有這類維管束。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 藻類",
              "isCorrect": false,
              "feedback": "藻類沒有圖中的莖維管束。"
            },
            {
              "id": "B",
              "text": "(B) 蘚苔植物",
              "isCorrect": false,
              "feedback": "蘚苔植物沒有這類維管束。"
            },
            {
              "id": "C",
              "text": "(C) 單子葉植物",
              "isCorrect": false,
              "feedback": "常見單子葉植物的莖維管束散生。"
            },
            {
              "id": "D",
              "text": "(D) 雙子葉植物。",
              "isCorrect": true,
              "feedback": "切面呈環列，符合常見雙子葉植物的莖。"
            }
          ],
          "coreNote": "莖維管束環列找雙子葉",
          "explanation": "莖的維管束排成一圈（環狀排列）且有形成層，這是「雙子葉植物」的特徵。"
        },
        {
          "id": "q2",
          "groupTitle": "題組（一）植物莖的運輸構造",
          "subLabel": "題組(一) 第(2)題",
          "source": "111年會考",
          "image": "images/up_ch3/g1.png",
          "passage": "老師在介紹維管束植物體內的運輸構造時，繪製了某植物莖的切面示意圖，如附圖所示，並以甲、乙、丙及丁分別標示不同的構造。老師接著請 4 位同學上臺，各自寫出醣類與水在植物體內主要的運輸位置與方向，學生的作答結果如附表所示。",
          "stem": "(2) 根據本文，推論哪一位同學的作答結果正確？",
          "table": {
            "headers": [
              "同學／構造",
              "甲",
              "乙",
              "丙",
              "丁"
            ],
            "rows": [
              [
                "同學1",
                "醣類↓",
                "",
                "水↑",
                ""
              ],
              [
                "同學2",
                "",
                "",
                "醣類↓",
                "水↑"
              ],
              [
                "同學3",
                "",
                "水↑",
                "水↑",
                "醣類↓"
              ],
              [
                "同學4",
                "",
                "",
                "水↑",
                "醣類↓↑"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 同學1",
              "isCorrect": false,
              "feedback": "醣類的主要輸送位置應是丁。"
            },
            {
              "id": "c2",
              "text": "🔍 同學2",
              "isCorrect": false,
              "feedback": "這一列對調了丙、丁的運輸物質。"
            },
            {
              "id": "c3",
              "text": "🔍 由內外位置辨認丙是木質部、丁是韌皮部",
              "isCorrect": true,
              "feedback": "抓到重點了！丙的水向上、丁的醣可雙向，符合表中同學4。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 同學1",
              "isCorrect": false,
              "feedback": "醣類的主要輸送位置應是丁。"
            },
            {
              "id": "B",
              "text": "(B) 同學2",
              "isCorrect": false,
              "feedback": "這一列對調了丙、丁的運輸物質。"
            },
            {
              "id": "C",
              "text": "(C) 同學3",
              "isCorrect": false,
              "feedback": "丁的醣類運輸可向上或向下，且水應標在丙。"
            },
            {
              "id": "D",
              "text": "(D) 同學4。",
              "isCorrect": true,
              "feedback": "丙的水向上、丁的醣可雙向，符合表中同學4。"
            }
          ],
          "coreNote": "丙送水上丁送醣雙向",
          "explanation": "內側丙是木質部把水往上（↑）送；外側丁是韌皮部把醣類雙向（↑↓）運送，同學 4 正確。"
        },
        {
          "id": "q3",
          "groupTitle": "題組（二）蒸散作用與氣泡移動",
          "subLabel": "題組(二) 第(1)題",
          "source": "115年會考",
          "image": "images/up_ch3/g2.png",
          "passage": "圖(一)為暄暄用來記錄植物蒸散作用速率的裝置，管中的氣泡會隨著植物的蒸散作用逐漸向右方移動，如箭頭所示，可以藉此推測植物的蒸散量。當需要使氣泡回到起始點時，可打開閥門使注水管的水向下流，氣泡就會向左移動。暄暄將此裝置放在室外一天，並重複於每一整點記錄氣泡的移動距離後，將氣泡的位置重新移動回起始點以收集下一整點的數據，最後得到圖(二)的數據。",
          "stem": "(1) 根據本文，下列對圖(二)數據的敘述何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 找每小時移動距離最大的長條",
              "isCorrect": true,
              "feedback": "抓到重點了！12～13時的長條最高，該時段平均蒸散速率最大。"
            },
            {
              "id": "c2",
              "text": "🔍 0～1時之間沒有發生蒸散作用",
              "isCorrect": false,
              "feedback": "0～1時的長條仍高於零。"
            },
            {
              "id": "c3",
              "text": "🔍 3～4時之間沒有發生蒸散作用",
              "isCorrect": false,
              "feedback": "3～4時的長條仍高於零。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 0～1時之間沒有發生蒸散作用",
              "isCorrect": false,
              "feedback": "0～1時的長條仍高於零。"
            },
            {
              "id": "B",
              "text": "(B) 3～4時之間沒有發生蒸散作用",
              "isCorrect": false,
              "feedback": "3～4時的長條仍高於零。"
            },
            {
              "id": "C",
              "text": "(C) 12～13時的平均蒸散速率為一天中最大值",
              "isCorrect": true,
              "feedback": "12～13時的長條最高，該時段平均蒸散速率最大。"
            },
            {
              "id": "D",
              "text": "(D) 6～7時的平均蒸散速率較7～8時的平均蒸散速率大。",
              "isCorrect": false,
              "feedback": "6～7時的長條較7～8時短。"
            }
          ],
          "coreNote": "每時氣泡移距比蒸散",
          "explanation": "12～13 時氣泡移動距離最長，平均蒸散速率最快；0～4 時氣泡仍有移動，表示夜晚仍有微弱蒸散。"
        },
        {
          "id": "q4",
          "groupTitle": "題組（二）蒸散作用與氣泡移動",
          "subLabel": "題組(二) 第(2)題",
          "source": "115年會考",
          "image": "images/up_ch3/g2.png",
          "passage": "圖(一)為暄暄用來記錄植物蒸散作用速率的裝置，管中的氣泡會隨著植物的蒸散作用逐漸向右方移動，如箭頭所示，可以藉此推測植物的蒸散量。當需要使氣泡回到起始點時，可打開閥門使注水管的水向下流，氣泡就會向左移動。暄暄將此裝置放在室外一天，並重複於每一整點記錄氣泡的移動距離後，將氣泡的位置重新移動回起始點以收集下一整點的數據，最後得到圖(二)的數據。",
          "stem": "(2) 若依據暄暄的方式操作實驗，但將實驗裝置移至通風良好的乾燥室內放置兩天，則最不可能發生下列哪一種情況？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 氣孔關閉就是氣泡一定會向左",
              "isCorrect": false,
              "feedback": "再看一次題幹問的是什麼。裝置在乾燥室內，氣孔不會吸水倒送使氣泡向左。"
            },
            {
              "id": "c2",
              "text": "🔍 氣泡左移可由注水造成，氣孔不是本裝置的吸水入口",
              "isCorrect": true,
              "feedback": "抓到重點了！裝置在乾燥室內，氣孔不會吸水倒送使氣泡向左。"
            },
            {
              "id": "c3",
              "text": "🔍 放進乾燥室內就會由氣孔吸水",
              "isCorrect": false,
              "feedback": "試著回到圖表或題幹找依據。裝置在乾燥室內，氣孔不會吸水倒送使氣泡向左。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 第一、二天記錄到的氣泡移動距離總和相近",
              "isCorrect": false,
              "feedback": "光照與環境條件相近時，兩天的總移動量可能相近。"
            },
            {
              "id": "B",
              "text": "(B) 在兩天的相同時段中，氣泡移動的距離相近",
              "isCorrect": false,
              "feedback": "若環境維持相似，同時段的移動距離可能接近。"
            },
            {
              "id": "C",
              "text": "(C) 植物氣孔關閉減緩蒸散，使管中氣泡移動量很小",
              "isCorrect": false,
              "feedback": "乾燥時植物可關閉氣孔以降低水分散失。"
            },
            {
              "id": "D",
              "text": "(D) 植物從氣孔吸收水分向下運輸，使管中氣泡向左移動。",
              "isCorrect": true,
              "feedback": "裝置在乾燥室內，氣孔不會吸水倒送使氣泡向左。"
            }
          ],
          "coreNote": "氣孔散水根端吸水",
          "explanation": "根端從裝置吸水，葉片由氣孔散失水蒸氣。乾燥可能使氣孔關閉，減少氣泡右移的距離。由題述裝置可知，向左移是注水管供水時的情形，從氣孔吸水向下輸送不是預期現象。"
        },
        {
          "id": "q5",
          "groupTitle": "題組（三）細菌感染與血球數量",
          "subLabel": "題組(三) 第(1)題",
          "source": "109年會考",
          "image": null,
          "passage": "某病患被細菌感染而引發肺炎，經檢查後證實為肺炎鏈球菌感染，以甲、乙、丙代表人體內的三種血球，附表為此病患檢驗結果及正常成年人血球數量統計資料的比較，結果顯示此病患體內對抗病原菌的某種血球數量有異常增加的現象。",
          "stem": "(1) 根據本文，肺炎鏈球菌不具有下列何者？",
          "table": {
            "headers": [
              "血球種類",
              "甲",
              "乙",
              "丙"
            ],
            "rows": [
              [
                "正常成年人的血球數量（萬個/立方毫米）",
                "0.4～1.0",
                "20～45",
                "380～600"
              ],
              [
                "病患檢驗結果（萬個/立方毫米）",
                "2.9",
                "38",
                "575"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 細菌沒有DNA",
              "isCorrect": false,
              "feedback": "再看一次題幹問的是什麼。細菌沒有核膜包圍的細胞核。"
            },
            {
              "id": "c2",
              "text": "🔍 細菌沒有細胞膜",
              "isCorrect": false,
              "feedback": "試著回到圖表或題幹找依據。細菌沒有核膜包圍的細胞核。"
            },
            {
              "id": "c3",
              "text": "🔍 辨認肺炎鏈球菌屬原核生物",
              "isCorrect": true,
              "feedback": "抓到重點了！細菌沒有核膜包圍的細胞核。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) DNA",
              "isCorrect": false,
              "feedback": "細菌有DNA，遺傳物質通常位於擬核區。"
            },
            {
              "id": "B",
              "text": "(B) 細胞質",
              "isCorrect": false,
              "feedback": "細菌有細胞質供代謝反應進行。"
            },
            {
              "id": "C",
              "text": "(C) 細胞膜",
              "isCorrect": false,
              "feedback": "細菌有細胞膜，具選擇性通透功能。"
            },
            {
              "id": "D",
              "text": "(D) 細胞核。",
              "isCorrect": true,
              "feedback": "細菌沒有核膜包圍的細胞核。"
            }
          ],
          "coreNote": "細菌有DNA無細胞核",
          "explanation": "肺炎鏈球菌是細菌（原核生物），遺傳物質沒有核膜包圍，所以「沒有細胞核」。"
        },
        {
          "id": "q6",
          "groupTitle": "題組（三）細菌感染與血球數量",
          "subLabel": "題組(三) 第(2)題",
          "source": "109年會考",
          "image": null,
          "passage": "某病患被細菌感染而引發肺炎，經檢查後證實為肺炎鏈球菌感染，以甲、乙、丙代表人體內的三種血球，附表為此病患檢驗結果及正常成年人血球數量統計資料的比較，結果顯示此病患體內對抗病原菌的某種血球數量有異常增加的現象。",
          "stem": "(2) 已知紅血球為血液中數量最多的血球，根據本文，關於甲、乙、丙的推論，下列何者正確？",
          "table": {
            "headers": [
              "血球種類",
              "甲",
              "乙",
              "丙"
            ],
            "rows": [
              [
                "正常成年人的血球數量（萬個/立方毫米）",
                "0.4～1.0",
                "20～45",
                "380～600"
              ],
              [
                "病患檢驗結果（萬個/立方毫米）",
                "2.9",
                "38",
                "575"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 先找最多的丙，再找感染時增加的甲",
              "isCorrect": true,
              "feedback": "抓到重點了！甲偏高是白血球，丙最多是紅血球，乙為血小板。"
            },
            {
              "id": "c2",
              "text": "🔍 甲：血小板，乙：白血球，丙：紅血球",
              "isCorrect": false,
              "feedback": "丙的數量最多，應是紅血球，但甲應是白血球。"
            },
            {
              "id": "c3",
              "text": "🔍 甲：血小板，乙：紅血球，丙：白血球",
              "isCorrect": false,
              "feedback": "乙的數量少於丙，乙不是紅血球。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲：血小板，乙：白血球，丙：紅血球",
              "isCorrect": false,
              "feedback": "丙的數量最多，應是紅血球，但甲應是白血球。"
            },
            {
              "id": "B",
              "text": "(B) 甲：血小板，乙：紅血球，丙：白血球",
              "isCorrect": false,
              "feedback": "乙的數量少於丙，乙不是紅血球。"
            },
            {
              "id": "C",
              "text": "(C) 甲：白血球，乙：紅血球，丙：血小板",
              "isCorrect": false,
              "feedback": "丙的數量最多，應是紅血球，乙才是血小板。"
            },
            {
              "id": "D",
              "text": "(D) 甲：白血球，乙：血小板，丙：紅血球。",
              "isCorrect": true,
              "feedback": "甲偏高是白血球，丙最多是紅血球，乙為血小板。"
            }
          ],
          "coreNote": "紅最多白最少板居中",
          "explanation": "數量最多是紅血球（丙）、其次血小板（乙）、最少是白血球（甲，感染時異常飆升）。"
        },
        {
          "id": "q7",
          "groupTitle": "題組（四）出血時間檢查",
          "subLabel": "題組(四) 第(1)題",
          "source": "114年會考",
          "image": "images/up_ch3/g4.png",
          "passage": "小花至醫院做「出血時間檢查」，步驟如下：一、以針刺耳垂使其流血。二、等30秒後以濾紙接觸耳垂。三、每隔30秒後再次以濾紙接觸耳垂，以此類推直到出血停止。小花檢測結果的紀錄如附圖，圖中●代表每次以濾紙接觸耳垂所得到的出血範圍。附表為本項檢查的參考數值與相關判定的資料。",
          "stem": "(1) 僅根據小花檢測的初步結果，下列推論何者最合理？",
          "table": {
            "caption": "備註：此檢測僅作參考，須再以其他方式檢查，才能確診結論",
            "headers": [
              "出血時間",
              "判定",
              "可能狀況"
            ],
            "rows": [
              [
                "低於1分鐘",
                "過短",
                "須進一步檢查"
              ],
              [
                "1～5分鐘",
                "容許範圍",
                "無異常"
              ],
              [
                "超過5分鐘",
                "過長",
                "1.罹患X減少症\n2.其他凝血因子異常"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 只看黑點大小，不用計算經過時間",
              "isCorrect": false,
              "feedback": "再看一次題幹問的是什麼。11點×30秒＝330秒，超過5分鐘，符合表中「過長」。"
            },
            {
              "id": "c2",
              "text": "🔍 用黑點數乘每次取樣間隔",
              "isCorrect": true,
              "feedback": "抓到重點了！11點×30秒＝330秒，超過5分鐘，符合表中「過長」。"
            },
            {
              "id": "c3",
              "text": "🔍 5分半仍在1～5分鐘內",
              "isCorrect": false,
              "feedback": "試著回到圖表或題幹找依據。11點×30秒＝330秒，超過5分鐘，符合表中「過長」。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 出血時間過短，須進一步檢查",
              "isCorrect": false,
              "feedback": "11次各隔30秒，約5分半，並未低於1分鐘。"
            },
            {
              "id": "B",
              "text": "(B) 出血時間於容許範圍內，可能無異常",
              "isCorrect": false,
              "feedback": "5分半已超出1～5分鐘的容許範圍。"
            },
            {
              "id": "C",
              "text": "(C) 出血時間於容許範圍內，但可能罹患X減少症或其他凝血因子異常",
              "isCorrect": false,
              "feedback": "雖可能需要檢查血小板或凝血因子，但時間已超出容許範圍。"
            },
            {
              "id": "D",
              "text": "(D) 出血時間過長，可能罹患X減少症或其他凝血因子異常。",
              "isCorrect": true,
              "feedback": "11點×30秒＝330秒，超過5分鐘，符合表中「過長」。"
            }
          ],
          "coreNote": "十一點每點半分超五分",
          "explanation": "圖上有11個黑點，每隔30秒取樣一次，第11個落在330秒（5分半），超過表列5分鐘的上限。依表可推測血小板減少或其他凝血因子異常，需進一步檢查才能確定。"
        },
        {
          "id": "q8",
          "groupTitle": "題組（四）出血時間檢查",
          "subLabel": "題組(四) 第(2)題",
          "source": "114年會考",
          "image": "images/up_ch3/g4.png",
          "passage": "小花至醫院做「出血時間檢查」，步驟如下：一、以針刺耳垂使其流血。二、等30秒後以濾紙接觸耳垂。三、每隔30秒後再次以濾紙接觸耳垂，以此類推直到出血停止。小花檢測結果的紀錄如附圖，圖中●代表每次以濾紙接觸耳垂所得到的出血範圍。附表為本項檢查的參考數值與相關判定的資料。",
          "stem": "(2) 表中的X最可能為下列何者？",
          "table": {
            "caption": "備註：此檢測僅作參考，須再以其他方式檢查，才能確診結論",
            "headers": [
              "出血時間",
              "判定",
              "可能狀況"
            ],
            "rows": [
              [
                "低於1分鐘",
                "過短",
                "須進一步檢查"
              ],
              [
                "1～5分鐘",
                "容許範圍",
                "無異常"
              ],
              [
                "超過5分鐘",
                "過長",
                "1.罹患X減少症\n2.其他凝血因子異常"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 淋巴",
              "isCorrect": false,
              "feedback": "淋巴是液體，並非本題的止血成分。"
            },
            {
              "id": "c2",
              "text": "🔍 白血球",
              "isCorrect": false,
              "feedback": "白血球主要參與免疫防禦。"
            },
            {
              "id": "c3",
              "text": "🔍 從哪種血液成分直接協助止血來判斷",
              "isCorrect": true,
              "feedback": "抓到重點了！血小板協助形成初期止血栓，數量偏低可使出血時間延長。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 淋巴",
              "isCorrect": false,
              "feedback": "淋巴是液體，並非本題的止血成分。"
            },
            {
              "id": "B",
              "text": "(B) 白血球",
              "isCorrect": false,
              "feedback": "白血球主要參與免疫防禦。"
            },
            {
              "id": "C",
              "text": "(C) 紅血球",
              "isCorrect": false,
              "feedback": "紅血球主要運送氧氣。"
            },
            {
              "id": "D",
              "text": "(D) 血小板。",
              "isCorrect": true,
              "feedback": "血小板協助形成初期止血栓，數量偏低可使出血時間延長。"
            }
          ],
          "coreNote": "血小板少可能久出血",
          "explanation": "負責幫助血液凝固、止血的血球是「血小板」，數量過少會使出血時間過長。"
        }
      ]
    }
  ]
};
