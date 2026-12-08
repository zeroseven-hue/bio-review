// 離線免伺服器題庫檔案（與 down_ch3_data.json 100% 同步）
window.CHAPTER_DATA_REGISTRY = window.CHAPTER_DATA_REGISTRY || {};
window.CHAPTER_DATA_REGISTRY["down_ch3"] = {
  "chapterId": "down_ch3",
  "chapter": "下冊 CH3 生物命名與分類",
  "units": [
    {
      "id": "down_ch3_u1",
      "title": "（一）化石與演化",
      "defaultRequiredCount": 3,
      "focusTitle": "📖 講義重點整理（一）化石與演化",
      "focusLines": [
        "(一) 化石與演化",
        " I.化石"
      ],
      "focusTable": {
        "headers": [
          "功能",
          "例子"
        ],
        "rows": [
          [
            "推斷外貌及構造",
            "牙齒:推測食性"
          ],
          [
            "推測生存環境",
            "珊瑚礁化石，推測當時在淺海，溫暖處"
          ],
          [
            "推測形成時間",
            "標準化石 古:三葉蟲；中:海菊石、陸恐龍；新:鳥類、哺乳類"
          ],
          [
            "了解演化歷程",
            "發現一系列馬的化石，可以推斷馬的演化過程；4趾→3趾→單蹄"
          ]
        ]
      },
      "questions": [
        {
          "id": "q1",
          "source": "講義練習題",
          "image": null,
          "stem": "化石除了能作為地質年代的指標，也能幫助了解古生物當時的生存環境。下列有關化石的推論，何者錯誤？（本題的珊瑚化石指暖水淺海造礁珊瑚。）",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 把三葉蟲當成陸生動物",
              "isCorrect": false,
              "feedback": "回頭找圖文提供的分類線索。三葉蟲是海生動物，其化石支持海相沉積。"
            },
            {
              "id": "c2",
              "text": "🔍 找把海生化石誤當陸相的敘述",
              "isCorrect": true,
              "feedback": "抓到重點了！三葉蟲是海生動物，其化石支持海相沉積。"
            },
            {
              "id": "c3",
              "text": "🔍 看到珊瑚就忽略地層的其他條件",
              "isCorrect": false,
              "feedback": "再核對題目指定的比較條件。三葉蟲是海生動物，其化石支持海相沉積。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 西伯利亞冰原中挖出的大象化石，全身長有長毛，可推論當時的氣候較寒冷",
              "isCorrect": false,
              "feedback": "長毛可作為適應低溫的線索。"
            },
            {
              "id": "B",
              "text": "(B) 有珊瑚化石出現的地層，當時的沉積環境是熱帶且溫暖清澈的淺海海域",
              "isCorrect": false,
              "feedback": "造礁珊瑚可指示當時的溫暖淺海。"
            },
            {
              "id": "C",
              "text": "(C) 臺灣東北角海岸的岩層表面有海膽化石出露，可以佐證臺灣島曾經抬升",
              "isCorrect": false,
              "feedback": "現今出露的海膽化石可作為海相地層抬升的佐證。"
            },
            {
              "id": "D",
              "text": "(D) 地層中出現三葉蟲的化石，可判定該地層為古生代的陸地沉積岩層。",
              "isCorrect": true,
              "feedback": "三葉蟲是海生動物，其化石支持海相沉積。"
            }
          ],
          "coreNote": "三葉蟲化石指向古海洋",
          "explanation": "D 把海相誤判為陸相。三葉蟲是古生代海生動物，原地保存的化石可支持海洋沉積。暖水淺海造礁珊瑚可指示溫暖、光照充足的淺水環境；其他珊瑚也可能生活在寒冷深海，須先辨認種類。"
        },
        {
          "id": "q2",
          "source": "100年基測",
          "image": null,
          "stem": "在地層中發現下列何者，最能作為該地層過去曾經位於海裡的證據？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 隕石",
              "isCorrect": false,
              "feedback": "隕石來自太空，無法獨立判定沉積環境。"
            },
            {
              "id": "c2",
              "text": "🔍 馬的化石",
              "isCorrect": false,
              "feedback": "馬是陸生動物。"
            },
            {
              "id": "c3",
              "text": "🔍 直接檢查化石生物原先的生存環境",
              "isCorrect": true,
              "feedback": "抓到重點了！三葉蟲生活在海中，化石最能支持海相環境。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 隕石",
              "isCorrect": false,
              "feedback": "隕石來自太空，無法獨立判定沉積環境。"
            },
            {
              "id": "B",
              "text": "(B) 馬的化石",
              "isCorrect": false,
              "feedback": "馬是陸生動物。"
            },
            {
              "id": "C",
              "text": "(C) 火成岩的岩脈",
              "isCorrect": false,
              "feedback": "火成岩脈表示岩漿曾侵入，不能直接指示古海洋。"
            },
            {
              "id": "D",
              "text": "(D) 三葉蟲的化石",
              "isCorrect": true,
              "feedback": "三葉蟲生活在海中，化石最能支持海相環境。"
            }
          ],
          "coreNote": "海生三葉蟲是海相證據",
          "explanation": "題目問「過去在海裡」，直接找海洋生物化石就對了！三葉蟲住在古生代海洋，最能當作海洋證據。"
        },
        {
          "id": "q3",
          "source": "講義練習題",
          "image": "images/down_ch3/u1_q3.png",
          "stem": "下表為地質年代簡表，下圖則為某地的沈積岩層縱剖面，其中岩層甲含象化石，岩層乙不含化石，岩層丙含有三葉蟲化石，而丁為一斷層，根據圖表判斷，下列何者為最合理的推論？",
          "table": {
            "headers": [
              "代",
              "化石"
            ],
            "rows": [
              [
                "新生代",
                "象"
              ],
              [
                "中生代",
                "恐龍"
              ],
              [
                "古生代",
                "三葉蟲"
              ],
              [
                "原生代",
                "化石少見"
              ],
              [
                "始生代",
                "化石少見"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 先找斷層切過的最年輕岩層，再用化石判年代",
              "isCorrect": true,
              "feedback": "抓到重點了！斷層晚於它切過的新生代甲層。"
            },
            {
              "id": "c2",
              "text": "🔍 用最下面的岩層當成斷層的同時代標記",
              "isCorrect": false,
              "feedback": "再核對題目指定的比較條件。斷層晚於它切過的新生代甲層。"
            },
            {
              "id": "c3",
              "text": "🔍 認為斷層早於被切過的甲層",
              "isCorrect": false,
              "feedback": "回頭找圖文提供的分類線索。斷層晚於它切過的新生代甲層。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 由於岩層甲在最上層且含有象化石，所以斷層丁發生在古生代",
              "isCorrect": false,
              "feedback": "甲層含象化石，斷層切穿甲層，不能早到古生代。"
            },
            {
              "id": "B",
              "text": "(B) 由於岩層乙不含化石，所以斷層丁發生時間在三葉蟲出現之前",
              "isCorrect": false,
              "feedback": "無化石不代表乙層早於三葉蟲。"
            },
            {
              "id": "C",
              "text": "(C) 由於岩層丙在最下層且含有三葉蟲化石，所以斷層丁發生在古生代",
              "isCorrect": false,
              "feedback": "即使丙層屬古生代，斷層仍晚於它切過的上方甲層。"
            },
            {
              "id": "D",
              "text": "(D) 由於斷層丁切過的岩層中最年輕的是新生代，所以斷層丁發生在新生代。",
              "isCorrect": true,
              "feedback": "斷層晚於它切過的新生代甲層。"
            }
          ],
          "coreNote": "斷層晚於所切最嫩岩層",
          "explanation": "斷層必晚於它切穿的岩層。丁切過的最年輕岩層為含象化石的甲，屬新生代，因此丁不可能發生在更早的古生代。圖中的資訊只能推定相對先後，不能算出確切年代。"
        },
        {
          "id": "q4",
          "source": "94年基測",
          "image": "images/down_ch3/u1_q4.png",
          "stem": "科學家檢視三種哺乳動物及原始爬行動物化石的前肢骨，發現骨頭的基本構造與排列非常相似，如下圖，卻各具爬行、飛行、游泳、擲握等不同的功能。由此事實推論此三種哺乳動物的起源與器官功能歧異的原因，下列何者為最適當的推論？（「原始爬行動物」沿用原題用語，指早期呈爬行類外形的羊膜動物。）",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 非源自爬行動物；適應相同的生活環境",
              "isCorrect": false,
              "feedback": "共同骨架支持共同祖先，各種前肢用途也反映不同環境。"
            },
            {
              "id": "c2",
              "text": "🔍 分開判讀骨骼基本排列與前肢用途",
              "isCorrect": true,
              "feedback": "抓到重點了！骨架反映共同祖先，不同生活環境促成前肢功能分化。"
            },
            {
              "id": "c3",
              "text": "🔍 非源自爬行動物；適應不同的生活環境",
              "isCorrect": false,
              "feedback": "相似的基本排列支持共同祖先。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 非源自爬行動物；適應不同的生活環境",
              "isCorrect": false,
              "feedback": "相似的基本排列支持共同祖先。"
            },
            {
              "id": "B",
              "text": "(B) 非源自爬行動物；適應相同的生活環境",
              "isCorrect": false,
              "feedback": "共同骨架支持共同祖先，各種前肢用途也反映不同環境。"
            },
            {
              "id": "C",
              "text": "(C) 源自共同的爬行動物祖先；適應不同的生活環境",
              "isCorrect": true,
              "feedback": "骨架反映共同祖先，不同生活環境促成前肢功能分化。"
            },
            {
              "id": "D",
              "text": "(D) 源自共同的爬行動物祖先；適應相同的生活環境。",
              "isCorrect": false,
              "feedback": "飛行、游泳等用途反映不同生活條件。"
            }
          ],
          "coreNote": "同源骨架功能可分化",
          "explanation": "前肢骨骼的基本排列相似，支持共享祖先。不同環境下，這些同源構造演化出飛行、游泳或擲握等不同功能，符合 C 的推論。現代分類將哺乳類歸於合弓類，與現生爬蟲類共享更早的祖先。"
        },
        {
          "id": "q5",
          "source": "講義練習題",
          "image": null,
          "stem": "下列四種曾經在地球上發生的事件中，何者發生的時間最晚？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 海洋出現",
              "isCorrect": false,
              "feedback": "海洋在三葉蟲出現之前便已存在。"
            },
            {
              "id": "c2",
              "text": "🔍 地殼出現",
              "isCorrect": false,
              "feedback": "早期地球先形成地殼。"
            },
            {
              "id": "c3",
              "text": "🔍 比較地球環境形成與三葉蟲出現的先後",
              "isCorrect": true,
              "feedback": "抓到重點了！三葉蟲到古生代才出現，晚於早期原核生物。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 海洋出現",
              "isCorrect": false,
              "feedback": "海洋在三葉蟲出現之前便已存在。"
            },
            {
              "id": "B",
              "text": "(B) 地殼出現",
              "isCorrect": false,
              "feedback": "早期地球先形成地殼。"
            },
            {
              "id": "C",
              "text": "(C) 三葉蟲出現",
              "isCorrect": true,
              "feedback": "三葉蟲到古生代才出現，晚於早期原核生物。"
            },
            {
              "id": "D",
              "text": "(D) 原核生物出現",
              "isCorrect": false,
              "feedback": "原核生物出現早於三葉蟲。"
            }
          ],
          "coreNote": "先地殼海洋再到古生物",
          "explanation": "地球歷史先後：地殼出現 → 海洋出現 → 原核生物出現 → 三葉蟲出現（古生代才出現），所以最晚的是三葉蟲。"
        }
      ]
    },
    {
      "id": "down_ch3_u2",
      "title": "（二）命名與分類階層",
      "defaultRequiredCount": 5,
      "focusTitle": "📖 講義重點整理（二）命名與分類階層",
      "focusLines": [
        "(二) 命名",
        "同種:",
        "1.自然情況可交配",
        "2.其子代具有生殖能力",
        "3.同種學名相同",
        "林奈二名法"
      ],
      "focusTable": {
        "headers": [
          "{{屬}}名",
          "{{種小}}名"
        ],
        "rows": [
          [
            "{{名}}詞",
            "{{形容}}詞"
          ],
          [
            "Homo或Homo  人",
            "sapiens或sapiens 有智慧的"
          ],
          [
            "表示{{親緣}}關係\n屬名相同=同屬(親緣近)",
            "形容特徵、產地、發現者\n種小名相同，不見得有關係"
          ]
        ]
      },
      "focusLinesAfter": [
        "七階:界、門、綱、目、科、屬、{{種}}(最基本單位)",
        "當某階層相同時，往上的階層也會相同。"
      ],
      "questions": [
        {
          "id": "q1",
          "source": "102年基測",
          "image": "images/down_ch3/u2_q1.png",
          "stem": "附表是拉丁文及其參考意義的對照表。某一待確認學名的豬與野豬之外觀形態如附圖所示，已知兩者自然交配下所生的子代具有生殖能力，且野豬的學名為Sus scrofa，則此待確認的豬之學名應為下列何者？",
          "table": {
            "headers": [
              "拉丁文",
              "參考意義"
            ],
            "rows": [
              [
                "sus",
                "豬"
              ],
              [
                "porcula",
                "姬豬（小的豬）"
              ],
              [
                "scrofa",
                "豬的"
              ],
              [
                "laevis",
                "無毛的"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 題目已給出自然交配且子代可育",
              "isCorrect": true,
              "feedback": "抓到重點了！兩者依題意屬同一種，使用野豬的完整學名。"
            },
            {
              "id": "c2",
              "text": "🔍 Sus laevis",
              "isCorrect": false,
              "feedback": "屬名相同，但種小名改變便不是同一完整學名。"
            },
            {
              "id": "c3",
              "text": "🔍 Porcula scrofa",
              "isCorrect": false,
              "feedback": "屬名改成Porcula就不是題目的同一種豬。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) Sus laevis",
              "isCorrect": false,
              "feedback": "屬名相同，但種小名改變便不是同一完整學名。"
            },
            {
              "id": "B",
              "text": "(B) Sus scrofa",
              "isCorrect": true,
              "feedback": "兩者依題意屬同一種，使用野豬的完整學名。"
            },
            {
              "id": "C",
              "text": "(C) Porcula scrofa",
              "isCorrect": false,
              "feedback": "屬名改成Porcula就不是題目的同一種豬。"
            },
            {
              "id": "D",
              "text": "(D) Porcula laevis。",
              "isCorrect": false,
              "feedback": "兩個字都改變，不符合題示的同種關係。"
            }
          ],
          "coreNote": "能育子代支持同一學名",
          "explanation": "依題目採用的種概念，兩者能自然交配並產生可育子代，歸為同種，完整學名都為 Sus scrofa。毛色、毛量和外觀差異不會使同一物種另取一個學名。"
        },
        {
          "id": "q2",
          "source": "92年基測",
          "image": "images/down_ch3/u2_q2.png",
          "stem": "甲、乙、丙、丁、戊是屬於同一目之五種生物，右圖表示它們的分類階層。下列何種生物和戊的親緣關係最接近？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 乙",
              "isCorrect": false,
              "feedback": "乙在另一科，關係不如丁近。"
            },
            {
              "id": "c2",
              "text": "🔍 從戊所在框由小向上找第一個共同階層",
              "isCorrect": true,
              "feedback": "抓到重點了！丁與戊同科，四個選項中共同階層最小。"
            },
            {
              "id": "c3",
              "text": "🔍 甲",
              "isCorrect": false,
              "feedback": "甲和戊只同目，圖中的科不同。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲",
              "isCorrect": false,
              "feedback": "甲和戊只同目，圖中的科不同。"
            },
            {
              "id": "B",
              "text": "(B) 乙",
              "isCorrect": false,
              "feedback": "乙在另一科，關係不如丁近。"
            },
            {
              "id": "C",
              "text": "(C) 丙",
              "isCorrect": false,
              "feedback": "丙和戊也只同目。"
            },
            {
              "id": "D",
              "text": "(D) 丁。",
              "isCorrect": true,
              "feedback": "丁與戊同科，四個選項中共同階層最小。"
            }
          ],
          "coreNote": "共同分類框越小越近",
          "explanation": "看分類框圖，戊跟丁都在同一個「科」底下，階層越低越近，所以跟戊最接近的是丁。"
        },
        {
          "id": "q3",
          "source": "94年基測",
          "image": null,
          "stem": "有關生物分類階層的敘述，下列何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 「同科」必「同屬」",
              "isCorrect": false,
              "feedback": "一科可以包含許多屬。"
            },
            {
              "id": "c2",
              "text": "🔍 「同綱」必「同目」",
              "isCorrect": false,
              "feedback": "一綱可以包含多個目。"
            },
            {
              "id": "c3",
              "text": "🔍 屬比綱小，判上下階層要看包含關係",
              "isCorrect": true,
              "feedback": "抓到重點了！同屬共享較小的分類階層，通常比只同綱更接近。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 「同科」必「同屬」",
              "isCorrect": false,
              "feedback": "一科可以包含許多屬。"
            },
            {
              "id": "B",
              "text": "(B) 「同綱」必「同目」",
              "isCorrect": false,
              "feedback": "一綱可以包含多個目。"
            },
            {
              "id": "C",
              "text": "(C) 「同綱」的親緣比「同科」的親緣近",
              "isCorrect": false,
              "feedback": "科比綱更小，同科是更接近的分類依據。"
            },
            {
              "id": "D",
              "text": "(D) 「同屬」的親緣比「同綱」的親緣近。",
              "isCorrect": true,
              "feedback": "同屬共享較小的分類階層，通常比只同綱更接近。"
            }
          ],
          "coreNote": "同種向上同屬更近",
          "explanation": "分類階層由大到小是「界→門→綱→目→科→屬→種」，越往下越小、親緣越近，「同屬」比「同綱」小很多，所以親緣更近。"
        },
        {
          "id": "q4",
          "source": "105年會考",
          "image": null,
          "stem": "附表為小慧列出家燕及家雨燕的分類資料，她推論「家燕和家雨燕在分類上為不同科的生物」，依生物分類階層的概念，小慧最可能是根據表中的哪一項內容作出推論？",
          "table": {
            "caption": "表(二)",
            "headers": [
              "分類階層／鳥類名稱",
              "家燕",
              "家雨燕"
            ],
            "rows": [
              [
                "綱",
                "Aves",
                "Aves"
              ],
              [
                "目",
                "Passeriformes",
                "Apodiformes"
              ],
              [
                "屬",
                "Hirundo",
                "Apus"
              ],
              [
                "種",
                "rustica",
                "nipalensis"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 要推定不同科，先找比科更大的階層",
              "isCorrect": true,
              "feedback": "抓到重點了！兩者的目不同，因此下面的科也必不同。"
            },
            {
              "id": "c2",
              "text": "🔍 綱",
              "isCorrect": false,
              "feedback": "兩者同屬鳥綱，不能據此判定是否同科。"
            },
            {
              "id": "c3",
              "text": "🔍 屬",
              "isCorrect": false,
              "feedback": "不同屬可以同科。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 綱",
              "isCorrect": false,
              "feedback": "兩者同屬鳥綱，不能據此判定是否同科。"
            },
            {
              "id": "B",
              "text": "(B) 目",
              "isCorrect": true,
              "feedback": "兩者的目不同，因此下面的科也必不同。"
            },
            {
              "id": "C",
              "text": "(C) 屬",
              "isCorrect": false,
              "feedback": "不同屬可以同科。"
            },
            {
              "id": "D",
              "text": "(D) 種。",
              "isCorrect": false,
              "feedback": "不同種可以在同一科，甚至在同一屬。"
            }
          ],
          "coreNote": "不同目必為不同科",
          "explanation": "表格裡家燕是 Passeriformes（目）、家雨燕是 Apodiformes（目），「目」不同，往下推「科、屬、種」也一定不同！"
        },
        {
          "id": "q5",
          "source": "114年會考",
          "image": null,
          "stem": "附表為部分鳥類資料，推論表中所有鳥類在分類上的敘述，何者是可能的？",
          "table": {
            "headers": [
              "科名",
              "俗名",
              "學名"
            ],
            "rows": [
              [
                "雁鴨科",
                "赤膀鴨",
                "Mareca strepera"
              ],
              [
                "雁鴨科",
                "羅文鴨",
                "Mareca falcata"
              ],
              [
                "雁鴨科",
                "赤頸鴨",
                "Mareca penelope"
              ],
              [
                "雁鴨科",
                "鳳頭潛鴨",
                "Aythya fuligula"
              ],
              [
                "鸕鶿科",
                "鸕鶿",
                "Phalacrocorax carbo"
              ],
              [
                "鵜鶘科",
                "卷羽鵜鶘",
                "Pelecanus crispus"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 最多包含4個目、4個屬",
              "isCorrect": false,
              "feedback": "同一科只能在同一個目，三科至多對應三目。"
            },
            {
              "id": "c2",
              "text": "🔍 先數科的上限，再數不同學名首字",
              "isCorrect": true,
              "feedback": "抓到重點了！三個科最多分屬三個目，學名首字共四種。"
            },
            {
              "id": "c3",
              "text": "🔍 最多包含3個目、6個屬",
              "isCorrect": false,
              "feedback": "有六種鳥，但只有四個屬名。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 最多包含3個目、4個屬",
              "isCorrect": true,
              "feedback": "三個科最多分屬三個目，學名首字共四種。"
            },
            {
              "id": "B",
              "text": "(B) 最多包含3個目、6個屬",
              "isCorrect": false,
              "feedback": "有六種鳥，但只有四個屬名。"
            },
            {
              "id": "C",
              "text": "(C) 最多包含4個目、4個屬",
              "isCorrect": false,
              "feedback": "同一科只能在同一個目，三科至多對應三目。"
            },
            {
              "id": "D",
              "text": "(D) 最多包含4個目、6個屬。",
              "isCorrect": false,
              "feedback": "四目超過上限，六屬也不符合學名資料。"
            }
          ],
          "coreNote": "三科最多三目四屬名",
          "explanation": "同科一定同目，表中有3個科（雁鴨科、鸕鶿科、鵜鶘科），所以最多只有3個目；數一數學名第一個字（屬名），共有 Mareca、Aythya、Phalacrocorax、Pelecanus 這4種屬名，所以是4個屬！"
        },
        {
          "id": "q6",
          "source": "100年聯測",
          "image": null,
          "stem": "小智參觀臺北市立動物園後，整理出亞洲黑熊、大貓熊的學名和分類階層資料，如表(一)所示；此外，他在書上只查到美洲黑熊、棕熊的學名，如表(二)所示。根據此二表，下列相關推論，何者最合理？",
          "table": {
            "headers": [
              "表別",
              "名稱",
              "學名",
              "分類階層"
            ],
            "rows": [
              [
                "表(一)",
                "亞洲黑熊",
                "Ursus thibetanus",
                "哺乳綱、食肉目、熊科"
              ],
              [
                "表(一)",
                "大貓熊",
                "Ailuropoda melanoleuca",
                "哺乳綱、食肉目、熊科"
              ],
              [
                "表(二)",
                "美洲黑熊",
                "Ursus americanus",
                ""
              ],
              [
                "表(二)",
                "棕熊",
                "Ursus arctos",
                ""
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 大貓熊和棕熊是不同屬且不同科",
              "isCorrect": false,
              "feedback": "大貓熊與棕熊屬名不同，但棕熊與亞洲黑熊同屬，故仍同熊科。"
            },
            {
              "id": "c2",
              "text": "🔍 亞洲黑熊和美洲黑熊是同屬但不同目",
              "isCorrect": false,
              "feedback": "兩者同屬Ursus，必也同目。"
            },
            {
              "id": "c3",
              "text": "🔍 先比亞洲黑熊與棕熊的學名首字",
              "isCorrect": true,
              "feedback": "抓到重點了！亞洲黑熊和棕熊同屬Ursus，同屬向上必同為哺乳綱。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 大貓熊和棕熊是不同屬且不同科",
              "isCorrect": false,
              "feedback": "大貓熊與棕熊屬名不同，但棕熊與亞洲黑熊同屬，故仍同熊科。"
            },
            {
              "id": "B",
              "text": "(B) 亞洲黑熊和美洲黑熊是同屬但不同目",
              "isCorrect": false,
              "feedback": "兩者同屬Ursus，必也同目。"
            },
            {
              "id": "C",
              "text": "(C) 亞洲黑熊和棕熊是同屬且都是哺乳綱",
              "isCorrect": true,
              "feedback": "亞洲黑熊和棕熊同屬Ursus，同屬向上必同為哺乳綱。"
            },
            {
              "id": "D",
              "text": "(D) 大貓熊和美洲黑熊是同屬且都是熊科。",
              "isCorrect": false,
              "feedback": "大貓熊是Ailuropoda，美洲黑熊是Ursus。"
            }
          ],
          "coreNote": "屬名同向上各階皆同",
          "explanation": "看學名第一個字（屬名）：亞洲黑熊 Ursus thibetanus 跟棕熊 Ursus arctos 都是 Ursus（同屬），同屬往上推一定同科、同目、同哺乳綱！"
        },
        {
          "id": "q7",
          "source": "112年會考",
          "image": null,
          "stem": "附表為生物研究保育中心網頁中四種植物的部分資料，有關此四種植物在分類階層上的敘述，下列何者無法確定？",
          "table": {
            "headers": [
              "編號",
              "俗名",
              "學名"
            ],
            "rows": [
              [
                "Lil-1",
                "桔梗蘭",
                "Dianella ensifolia"
              ],
              [
                "Lil-2",
                "臺灣百合",
                "Lilium formosanum"
              ],
              [
                "Lil-3",
                "粗莖麝香百合",
                "Lilium longiflorum"
              ],
              [
                "Myr-6",
                "臺灣赤楠",
                "Syzygium formosanum"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 確認哪些階層明載，哪些只能由下往上推",
              "isCorrect": true,
              "feedback": "抓到重點了！Lil-2與Myr-6不同屬，表中資料不足以判定是否同目。"
            },
            {
              "id": "c2",
              "text": "🔍 由不同屬直接判為不同目",
              "isCorrect": false,
              "feedback": "再核對題目指定的比較條件。Lil-2與Myr-6不同屬，表中資料不足以判定是否同目。"
            },
            {
              "id": "c3",
              "text": "🔍 用相同的種小名推論兩者同目",
              "isCorrect": false,
              "feedback": "回頭找圖文提供的分類線索。Lil-2與Myr-6不同屬，表中資料不足以判定是否同目。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) Lil-2和Lil-3為同科的植物",
              "isCorrect": false,
              "feedback": "Lil-2、Lil-3同屬Lilium，因此同科。"
            },
            {
              "id": "B",
              "text": "(B) Lil-2和Myr-6為同目的植物",
              "isCorrect": true,
              "feedback": "Lil-2與Myr-6不同屬，表中資料不足以判定是否同目。"
            },
            {
              "id": "C",
              "text": "(C) Lil-2和Lil-1為不同屬的植物",
              "isCorrect": false,
              "feedback": "Lilium與Dianella是兩個不同屬名。"
            },
            {
              "id": "D",
              "text": "(D) Lil-2和Myr-6為不同屬的植物。",
              "isCorrect": false,
              "feedback": "Lilium與Syzygium是不同屬名。"
            }
          ],
          "coreNote": "不同屬無法反推同目",
          "explanation": "學名第一字是屬名。Lil-2 與 Lil-3 同屬，必定同科；Lil-2 分別與 Lil-1 及 Myr-6 不同屬。不同屬可能同目也可能異目，附表未列目名，因此 B 無法確定。"
        },
        {
          "id": "q8",
          "source": "92年基測",
          "image": "images/down_ch3/u2_q8.png",
          "stem": "小茹根據下表所示之檢索表，可查出下圖昆蟲所屬的類別為下列何者？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 忽略觸角是否有分枝",
              "isCorrect": false,
              "feedback": "回頭找圖文提供的分類線索。走折線腳分支，再依分枝觸角抵達乙。"
            },
            {
              "id": "c2",
              "text": "🔍 先選腳的形狀，再判觸角是否有分枝",
              "isCorrect": true,
              "feedback": "抓到重點了！走折線腳分支，再依分枝觸角抵達乙。"
            },
            {
              "id": "c3",
              "text": "🔍 一開始只數背部斑點，不看腳",
              "isCorrect": false,
              "feedback": "再核對題目指定的比較條件。走折線腳分支，再依分枝觸角抵達乙。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲",
              "isCorrect": false,
              "feedback": "甲分支的腳有刷狀特徵，與圖示折線腳不符。"
            },
            {
              "id": "B",
              "text": "(B) 乙",
              "isCorrect": true,
              "feedback": "走折線腳分支，再依分枝觸角抵達乙。"
            },
            {
              "id": "C",
              "text": "(C) 丙",
              "isCorrect": false,
              "feedback": "要走到丙，須先符合沒有分枝的觸角。"
            },
            {
              "id": "D",
              "text": "(D) 丁。",
              "isCorrect": false,
              "feedback": "丁也要求沒有分枝的觸角，無須再比斑點數。"
            }
          ],
          "coreNote": "折線腳分枝觸角走乙",
          "explanation": "照著檢索表一步步看：先看腳（折線狀往下）→ 再看觸角（這隻蟲觸角有梳齒／羽毛狀分支，走上面那一支），直接對應到「乙」！"
        },
        {
          "id": "q9",
          "source": "111年會考補考",
          "image": null,
          "stem": "小山將甲、乙兩植物的學名整理如附表所示，關於表中兩植物的分類敘述，下列何者正確？",
          "table": {
            "headers": [
              "植物",
              "學名"
            ],
            "rows": [
              [
                "甲",
                "Pinus taiwanensis"
              ],
              [
                "乙",
                "Isoetes taiwanensis"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 同屬、同種",
              "isCorrect": false,
              "feedback": "屬名Pinus和Isoetes不同。"
            },
            {
              "id": "c2",
              "text": "🔍 不同屬、同種",
              "isCorrect": false,
              "feedback": "同種必同屬，兩者只是種小名相同。"
            },
            {
              "id": "c3",
              "text": "🔍 先比第一個字，再比較完整學名",
              "isCorrect": true,
              "feedback": "抓到重點了！兩個屬名不同，完整學名也不同。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 同屬、同種",
              "isCorrect": false,
              "feedback": "屬名Pinus和Isoetes不同。"
            },
            {
              "id": "B",
              "text": "(B) 不同屬、同種",
              "isCorrect": false,
              "feedback": "同種必同屬，兩者只是種小名相同。"
            },
            {
              "id": "C",
              "text": "(C) 不同屬、不同種",
              "isCorrect": true,
              "feedback": "兩個屬名不同，完整學名也不同。"
            },
            {
              "id": "D",
              "text": "(D) 不同界、不同種。",
              "isCorrect": false,
              "feedback": "兩者皆為植物，不屬於不同界。"
            }
          ],
          "coreNote": "種小名相同未必同種",
          "explanation": "學名第一個字是屬名（Pinus vs. Isoetes 不同），第二個字是種小名（taiwanensis），屬名不同就不是同種，所以不同屬、不同種。"
        },
        {
          "id": "q10",
          "source": "109年會考",
          "image": null,
          "stem": "小喬找到有關「小白鷺、中白鷺、大白鷺」的資料，並整理如附表所示。根據此表，成年的小白鷺學名應為下列何者？",
          "table": {
            "headers": [
              "俗名",
              "學名"
            ],
            "rows": [
              [
                "小白鷺",
                "Egretta garzetta"
              ],
              [
                "中白鷺",
                "Egretta intermedia"
              ],
              [
                "大白鷺",
                "Ardea alba"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 直接對照表中「小白鷺」那一列",
              "isCorrect": true,
              "feedback": "抓到重點了！小白鷺學名為Egretta garzetta，成年後仍然相同。"
            },
            {
              "id": "c2",
              "text": "🔍 Ardea alba",
              "isCorrect": false,
              "feedback": "Ardea alba是大白鷺。"
            },
            {
              "id": "c3",
              "text": "🔍 Egretta alba",
              "isCorrect": false,
              "feedback": "表中沒有將alba列在Egretta屬。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) Ardea alba",
              "isCorrect": false,
              "feedback": "Ardea alba是大白鷺。"
            },
            {
              "id": "B",
              "text": "(B) Egretta alba",
              "isCorrect": false,
              "feedback": "表中沒有將alba列在Egretta屬。"
            },
            {
              "id": "C",
              "text": "(C) Egretta garzetta",
              "isCorrect": true,
              "feedback": "小白鷺學名為Egretta garzetta，成年後仍然相同。"
            },
            {
              "id": "D",
              "text": "(D) Egretta intermedia。",
              "isCorrect": false,
              "feedback": "Egretta intermedia是中白鷺。"
            }
          ],
          "coreNote": "同種不因年齡換學名",
          "explanation": "同一物種不管幼年或成年，學名都一模一樣！直接對照表格找「小白鷺」，就是 Egretta garzetta。"
        },
        {
          "id": "q11",
          "source": "113年會考",
          "image": null,
          "stem": "小美在植物圖鑑中看到杜鵑花科(Ericaceae)中的金毛杜鵑(Rhododendron oldhamii)後，若想要依學名搜尋與此植物同屬但不同物種的植物，則下列何種查詢方式最能達到他的目的？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 學名第二個字為oldhamii的植物",
              "isCorrect": false,
              "feedback": "oldhamii是種小名，單比它無法找同屬。"
            },
            {
              "id": "c2",
              "text": "🔍 金毛杜鵑的屬名是Rhododendron",
              "isCorrect": true,
              "feedback": "抓到重點了！用Rhododendron找同屬，再排除原物種。"
            },
            {
              "id": "c3",
              "text": "🔍 學名第一個字為Ericaceae的植物",
              "isCorrect": false,
              "feedback": "Ericaceae是科名。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 學名第一個字為Ericaceae的植物",
              "isCorrect": false,
              "feedback": "Ericaceae是科名。"
            },
            {
              "id": "B",
              "text": "(B) 學名第二個字為oldhamii的植物",
              "isCorrect": false,
              "feedback": "oldhamii是種小名，單比它無法找同屬。"
            },
            {
              "id": "C",
              "text": "(C) 學名第一個字為Rhododendron的植物",
              "isCorrect": true,
              "feedback": "用Rhododendron找同屬，再排除原物種。"
            },
            {
              "id": "D",
              "text": "(D) 學名為Rhododendron oldhamii的植物。",
              "isCorrect": false,
              "feedback": "查完整原學名只會找到金毛杜鵑本身。"
            }
          ],
          "coreNote": "查同屬就比學名首字",
          "explanation": "學名第一個字是「屬名」，第二個字是「種小名」。要找「同屬但不同種」，就要抓第一個字一樣的 Rhododendron，種小名不一樣即可！"
        }
      ]
    },
    {
      "id": "down_ch3_u3",
      "title": "（三）五界與病毒",
      "defaultRequiredCount": 4,
      "focusTitle": "📖 講義重點整理（三）五界與病毒",
      "focusLines": [
        "(三) 五界                                      ",
        "病毒非五界",
        "由蛋白質+遺傳物質構成",
        "絕對寄生"
      ],
      "focusTable": {
        "headers": [
          "",
          "細菌",
          "藍綠菌",
          "原生菌類",
          "藻類",
          "原生動物",
          "黴菌",
          "蕈類",
          "酵母菌"
        ],
        "rows": [
          [
            "遺傳物質",
            "v",
            "v",
            "v",
            "v",
            "v",
            "v",
            "v",
            "v"
          ],
          [
            "細胞膜",
            "v",
            "v",
            "v",
            "v",
            "v",
            "v",
            "v",
            "v"
          ],
          [
            "細胞核",
            "X",
            "X",
            "v",
            "v",
            "v",
            "v",
            "v",
            "v"
          ],
          [
            "細胞壁",
            "v",
            "v",
            "v",
            "v",
            "X",
            "v",
            "v",
            "v"
          ],
          [
            "葉綠體",
            "X",
            "X(素)",
            "X",
            "v",
            "X",
            "X",
            "X",
            "X"
          ],
          [
            "說明",
            "有益有害",
            "",
            "",
            "部分可食用",
            "例外:眼蟲有葉綠體",
            "1.某些黴菌可提煉出抗生素\n",
            "1.部分可食用\n2.當藥材:冬蟲夏草",
            "1.麵包與2.製酒"
          ]
        ]
      },
      "focusImage": "images/down_ch3/focus_u3.png",
      "questions": [
        {
          "id": "q1",
          "source": "95年基測",
          "image": null,
          "stem": "下列有關生物分類中「原核生物界」的敘述，何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 由原生生物界之生物演化而來",
              "isCorrect": false,
              "feedback": "原核生物並非由原生生物演化而來。"
            },
            {
              "id": "c2",
              "text": "🔍 有完整細胞膜而無遺傳物質",
              "isCorrect": false,
              "feedback": "原核生物有DNA。"
            },
            {
              "id": "c3",
              "text": "🔍 區分沒有核膜包圍與沒有DNA",
              "isCorrect": true,
              "feedback": "抓到重點了！原核生物的DNA沒有被核膜包成細胞核。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 由原生生物界之生物演化而來",
              "isCorrect": false,
              "feedback": "原核生物並非由原生生物演化而來。"
            },
            {
              "id": "B",
              "text": "(B) 有完整細胞膜而無遺傳物質",
              "isCorrect": false,
              "feedback": "原核生物有DNA。"
            },
            {
              "id": "C",
              "text": "(C) 酵母菌為其代表生物",
              "isCorrect": false,
              "feedback": "酵母菌是有細胞核的真菌。"
            },
            {
              "id": "D",
              "text": "(D) 缺少核膜的構造。",
              "isCorrect": true,
              "feedback": "原核生物的DNA沒有被核膜包成細胞核。"
            }
          ],
          "coreNote": "原核無核膜仍有遺傳物質",
          "explanation": "原核生物有細胞膜，也有DNA，但遺傳物質沒有被核膜包圍。酵母菌有具核膜的細胞核，屬真菌。重點圖呈現的是舊式五界教學分類，不能據此把箭頭解讀為各界直接演化的順序。"
        },
        {
          "id": "q2",
          "source": "114年會考",
          "image": null,
          "stem": "甲、乙兩種生物的比較如附表。關於甲、乙所屬的分類，依序為下列何者？",
          "table": {
            "caption": "○ 表示有此特徵　－ 表示無此特徵",
            "headers": [
              "特徵",
              "甲",
              "乙"
            ],
            "rows": [
              [
                "細胞核",
                "○",
                "－"
              ],
              [
                "細胞膜",
                "○",
                "○"
              ],
              [
                "葉綠素",
                "－",
                "○"
              ],
              [
                "菌絲",
                "○",
                "－"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 有核且有菌絲先辨甲，再看乙缺細胞核",
              "isCorrect": true,
              "feedback": "抓到重點了！甲具細胞核及菌絲，乙無細胞核而有葉綠素，符合真菌與原核生物。"
            },
            {
              "id": "c2",
              "text": "🔍 原生生物界、真菌界",
              "isCorrect": false,
              "feedback": "甲的菌絲與無葉綠素特徵支持真菌。"
            },
            {
              "id": "c3",
              "text": "🔍 原生生物界、植物界",
              "isCorrect": false,
              "feedback": "乙沒有細胞核，不符合植物細胞。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 原生生物界、真菌界",
              "isCorrect": false,
              "feedback": "甲的菌絲與無葉綠素特徵支持真菌。"
            },
            {
              "id": "B",
              "text": "(B) 原生生物界、植物界",
              "isCorrect": false,
              "feedback": "乙沒有細胞核，不符合植物細胞。"
            },
            {
              "id": "C",
              "text": "(C) 真菌界、原生生物界",
              "isCorrect": false,
              "feedback": "甲是真菌，但乙缺細胞核，不屬真核的原生生物。"
            },
            {
              "id": "D",
              "text": "(D) 真菌界、原核生物界。",
              "isCorrect": true,
              "feedback": "甲具細胞核及菌絲，乙無細胞核而有葉綠素，符合真菌與原核生物。"
            }
          ],
          "coreNote": "甲有菌絲乙無核膜",
          "explanation": "甲有細胞核、有菌絲、沒有葉綠素，標準的「真菌界」；乙沒有細胞核卻有葉綠素，這就是「原核生物界」的藍綠菌！"
        },
        {
          "id": "q3",
          "source": "100年聯測",
          "image": null,
          "stem": "某篇介紹生質能源的文章中，其中一段文字為：「可利用某種真菌類的生物，將醣類含量高的玉米分解以產生酒精。」下列何者最可能是此段文字中所提到的生物？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 藍綠菌",
              "isCorrect": false,
              "feedback": "藍綠菌是原核生物。"
            },
            {
              "id": "c2",
              "text": "🔍 同時符合真菌與酒精發酵",
              "isCorrect": true,
              "feedback": "抓到重點了！酵母菌是真菌，可利用糖進行酒精發酵。"
            },
            {
              "id": "c3",
              "text": "🔍 黏菌",
              "isCorrect": false,
              "feedback": "本題採五界分類，黏菌列入原生生物。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 黏菌",
              "isCorrect": false,
              "feedback": "本題採五界分類，黏菌列入原生生物。"
            },
            {
              "id": "B",
              "text": "(B) 藍綠菌",
              "isCorrect": false,
              "feedback": "藍綠菌是原核生物。"
            },
            {
              "id": "C",
              "text": "(C) 酵母菌",
              "isCorrect": true,
              "feedback": "酵母菌是真菌，可利用糖進行酒精發酵。"
            },
            {
              "id": "D",
              "text": "(D) 大腸桿菌",
              "isCorrect": false,
              "feedback": "大腸桿菌是細菌，非真菌。"
            }
          ],
          "coreNote": "酵母菌發酵產酒精",
          "explanation": "依「真菌」和「產生酒精」兩項線索，酵母菌最符合。酵母菌可發酵簡單的糖。玉米主要含澱粉，實際利用其中的糖前，澱粉需先被分解成可發酵的糖。"
        },
        {
          "id": "q4",
          "source": "98年基測",
          "image": "images/down_ch3/u3_q4.png",
          "stem": "將某生物放置於有水的透明容器中，密封後給予陽光照射，並開始記錄容器內氧氣的含量變化，結果如右圖所示。根據此圖推測，此生物最可能是下列何者？（以該生物自身能否行光合作用判斷。）",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 珊瑚",
              "isCorrect": false,
              "feedback": "珊瑚是動物，本身不行光合作用。"
            },
            {
              "id": "c2",
              "text": "🔍 酵母菌",
              "isCorrect": false,
              "feedback": "酵母菌無葉綠體，不行產氧光合作用。"
            },
            {
              "id": "c3",
              "text": "🔍 曲線上升，找自身可光合作用的生物",
              "isCorrect": true,
              "feedback": "抓到重點了！矽藻可利用光能行光合作用並釋出氧氣。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 珊瑚",
              "isCorrect": false,
              "feedback": "珊瑚是動物，本身不行光合作用。"
            },
            {
              "id": "B",
              "text": "(B) 矽藻",
              "isCorrect": true,
              "feedback": "矽藻可利用光能行光合作用並釋出氧氣。"
            },
            {
              "id": "C",
              "text": "(C) 酵母菌",
              "isCorrect": false,
              "feedback": "酵母菌無葉綠體，不行產氧光合作用。"
            },
            {
              "id": "D",
              "text": "(D) 大腸桿菌。",
              "isCorrect": false,
              "feedback": "大腸桿菌不會行產氧光合作用。"
            }
          ],
          "coreNote": "照光增氧看自身光合",
          "explanation": "曲線顯示照光後容器內氧氣淨增加，符合光合作用產氧超過呼吸耗氧。依本題判準，矽藻自身能行光合作用。珊瑚本身是動物，部分珊瑚的共生藻能產氧，與宿主自身能產氧是不同的判準。"
        },
        {
          "id": "q5",
          "source": "103年會考",
          "image": null,
          "stem": "有四支透明且密閉的試管，分別培養草履蟲、酵母菌、藍綠菌和大腸桿菌，已知此四支試管內皆含CO2，但不含有機物，其他環境條件則皆適合上述生物的生存。在每日各12小時光照黑暗交替的情況下，下列哪種生物最可能在其試管內生長及繁衍子代？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 無有機物且有光和二氧化碳，找可自營者",
              "isCorrect": true,
              "feedback": "抓到重點了！藍綠菌利用光和二氧化碳製造有機物。"
            },
            {
              "id": "c2",
              "text": "🔍 草履蟲",
              "isCorrect": false,
              "feedback": "草履蟲需攝入有機物。"
            },
            {
              "id": "c3",
              "text": "🔍 酵母菌",
              "isCorrect": false,
              "feedback": "酵母菌需要糖等有機養分。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 草履蟲",
              "isCorrect": false,
              "feedback": "草履蟲需攝入有機物。"
            },
            {
              "id": "B",
              "text": "(B) 酵母菌",
              "isCorrect": false,
              "feedback": "酵母菌需要糖等有機養分。"
            },
            {
              "id": "C",
              "text": "(C) 藍綠菌",
              "isCorrect": true,
              "feedback": "藍綠菌利用光和二氧化碳製造有機物。"
            },
            {
              "id": "D",
              "text": "(D) 大腸桿菌。",
              "isCorrect": false,
              "feedback": "大腸桿菌需要可利用的有機碳源。"
            }
          ],
          "coreNote": "藍綠菌用光和碳造養分",
          "explanation": "試管裡「沒有有機物」只有二氧化碳，能在裡面活下來並繁殖，代表牠能自己做養分（行光合作用），只有藍綠菌可以！"
        },
        {
          "id": "q6",
          "source": "112年會考",
          "image": null,
          "stem": "豆腐乳為一種傳統發酵食品，其一做法是將豆腐接種毛黴菌以進行發酵，當豆腐被菌絲完全覆蓋後，再加入調味料而製成。下列有關毛黴菌構造的敘述，何者最合理？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 不具粒線體",
              "isCorrect": false,
              "feedback": "毛黴菌是真核生物，具有粒線體。"
            },
            {
              "id": "c2",
              "text": "🔍 由毛黴菌屬真菌推知細胞構造",
              "isCorrect": true,
              "feedback": "抓到重點了！毛黴菌沒有葉綠體。"
            },
            {
              "id": "c3",
              "text": "🔍 不具孢子",
              "isCorrect": false,
              "feedback": "毛黴菌可以形成孢子。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 不具孢子",
              "isCorrect": false,
              "feedback": "毛黴菌可以形成孢子。"
            },
            {
              "id": "B",
              "text": "(B) 不具粒線體",
              "isCorrect": false,
              "feedback": "毛黴菌是真核生物，具有粒線體。"
            },
            {
              "id": "C",
              "text": "(C) 不具葉綠體",
              "isCorrect": true,
              "feedback": "毛黴菌沒有葉綠體。"
            },
            {
              "id": "D",
              "text": "(D) 不具細胞壁。",
              "isCorrect": false,
              "feedback": "毛黴菌的菌絲細胞有細胞壁。"
            }
          ],
          "coreNote": "真菌有壁有核無葉綠體",
          "explanation": "毛黴菌屬於真菌界，真菌有細胞壁、有粒線體（真核生物）、會產生孢子，但「沒有葉綠體」，不能自己行光合作用！"
        },
        {
          "id": "q7",
          "source": "90年基測",
          "image": null,
          "stem": "琪琪用複式顯微鏡觀察洋蔥表皮細胞和蘑菇的菌絲細胞，並比較這兩種細胞的構造。下列敘述 何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 二者皆具有細胞壁及葉綠體",
              "isCorrect": false,
              "feedback": "兩者都有壁，但不都具葉綠體。"
            },
            {
              "id": "c2",
              "text": "🔍 二者皆不具有細胞壁及葉綠體",
              "isCorrect": false,
              "feedback": "洋蔥表皮和蘑菇菌絲均有細胞壁。"
            },
            {
              "id": "c3",
              "text": "🔍 判斷題目指定的洋蔥表皮和蘑菇菌絲",
              "isCorrect": true,
              "feedback": "抓到重點了！洋蔥鱗葉表皮通常不具葉綠體，菌絲也沒有，兩者都具細胞壁。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 二者皆具有細胞壁及葉綠體",
              "isCorrect": false,
              "feedback": "兩者都有壁，但不都具葉綠體。"
            },
            {
              "id": "B",
              "text": "(B) 二者皆不具有細胞壁及葉綠體",
              "isCorrect": false,
              "feedback": "洋蔥表皮和蘑菇菌絲均有細胞壁。"
            },
            {
              "id": "C",
              "text": "(C) 二者皆具有細胞壁，但不具有葉綠體",
              "isCorrect": true,
              "feedback": "洋蔥鱗葉表皮通常不具葉綠體，菌絲也沒有，兩者都具細胞壁。"
            },
            {
              "id": "D",
              "text": "(D) 二者皆具有葉綠體，但不具有細胞壁。",
              "isCorrect": false,
              "feedback": "兩項特徵都顛倒了。"
            }
          ],
          "coreNote": "洋蔥表皮菌絲有壁無葉綠體",
          "explanation": "洋蔥鱗葉的表皮細胞與蘑菇的菌絲都有細胞壁。一般用來觀察的洋蔥鱗葉表皮看不見葉綠體，蘑菇屬真菌也無葉綠體。兩者細胞壁的主要組成不同。"
        }
      ]
    },
    {
      "id": "down_ch3_u4",
      "title": "（四）植物界",
      "defaultRequiredCount": 7,
      "focusTitle": "📖 講義重點整理（四）植物界",
      "focusLines": [
        "(四)植物界"
      ],
      "focusImage": "images/down_ch3/focus_u4.png",
      "questions": [
        {
          "id": "q1",
          "source": "90年基測",
          "image": "images/down_ch3/u4_q1.png",
          "stem": "將四種植物依下圖所示方式分類，這是以下列何種構造的有無作為分類的依據？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 找椰子與榕樹有而筆筒樹與松沒有的構造",
              "isCorrect": true,
              "feedback": "抓到重點了！椰子樹、榕樹皆可開花，筆筒樹和松都不開花。"
            },
            {
              "id": "c2",
              "text": "🔍 種子",
              "isCorrect": false,
              "feedback": "松也會形成種子，無法照圖分組。"
            },
            {
              "id": "c3",
              "text": "🔍 葉形",
              "isCorrect": false,
              "feedback": "所列兩組各有不同葉形，無法用葉形有無作此分組。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 花",
              "isCorrect": true,
              "feedback": "椰子樹、榕樹皆可開花，筆筒樹和松都不開花。"
            },
            {
              "id": "B",
              "text": "(B) 種子",
              "isCorrect": false,
              "feedback": "松也會形成種子，無法照圖分組。"
            },
            {
              "id": "C",
              "text": "(C) 葉形",
              "isCorrect": false,
              "feedback": "所列兩組各有不同葉形，無法用葉形有無作此分組。"
            },
            {
              "id": "D",
              "text": "(D) 維管束。",
              "isCorrect": false,
              "feedback": "四種皆有維管束。"
            }
          ],
          "coreNote": "花能分被子與非被子",
          "explanation": "筆筒樹（蕨類）和松樹（裸子植物）皆有維管束但「不會開花」；椰子樹和榕樹都是被子植物「會開花」，故分類依據為「花」的有無。"
        },
        {
          "id": "q2",
          "source": "96年基測",
          "image": null,
          "stem": "小英從野外採集到一株植物，經觀察辨識後，發現這是一株蘚苔植物而非蕨類植物，則小英是藉由此植物的下列何種特徵才可以確認？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 以孢子繁殖",
              "isCorrect": false,
              "feedback": "兩類都可利用孢子繁殖。"
            },
            {
              "id": "c2",
              "text": "🔍 找蘚苔與蕨類的鑑別特徵",
              "isCorrect": true,
              "feedback": "抓到重點了！沒有真正的維管束可區分蘚苔與蕨類。"
            },
            {
              "id": "c3",
              "text": "🔍 植株矮小",
              "isCorrect": false,
              "feedback": "體型大小會隨種類和環境而異。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 植株矮小",
              "isCorrect": false,
              "feedback": "體型大小會隨種類和環境而異。"
            },
            {
              "id": "B",
              "text": "(B) 無維管束",
              "isCorrect": true,
              "feedback": "沒有真正的維管束可區分蘚苔與蕨類。"
            },
            {
              "id": "C",
              "text": "(C) 以孢子繁殖",
              "isCorrect": false,
              "feedback": "兩類都可利用孢子繁殖。"
            },
            {
              "id": "D",
              "text": "(D) 生長在陰溼環境。",
              "isCorrect": false,
              "feedback": "兩類都可能在陰溼處生長。"
            }
          ],
          "coreNote": "蘚苔無維管蕨類有",
          "explanation": "蘚苔和蕨類都喜歡陰溼環境、都用孢子繁殖，最核心的分類界線就是蘚苔「無維管束」，而蕨類有維管束！"
        },
        {
          "id": "q3",
          "source": "91年基測",
          "image": "images/down_ch3/u4_q3.png",
          "stem": "右圖是一種常見植物的花，觀察圖示並判斷該植物具有下列何種特徵？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 具有平行的葉脈",
              "isCorrect": false,
              "feedback": "不能由此圖判定葉脈平行。"
            },
            {
              "id": "c2",
              "text": "🔍 具有一枚子葉的種子",
              "isCorrect": false,
              "feedback": "圖未示種子的子葉數。"
            },
            {
              "id": "c3",
              "text": "🔍 從圖辨認花中央的雌蕊和周圍雄蕊",
              "isCorrect": true,
              "feedback": "抓到重點了！圖中同時能辨認柱頭、花柱與雄蕊花藥。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 具有平行的葉脈",
              "isCorrect": false,
              "feedback": "不能由此圖判定葉脈平行。"
            },
            {
              "id": "B",
              "text": "(B) 具有一枚子葉的種子",
              "isCorrect": false,
              "feedback": "圖未示種子的子葉數。"
            },
            {
              "id": "C",
              "text": "(C) 花中同時含有雌蕊和雄蕊",
              "isCorrect": true,
              "feedback": "圖中同時能辨認柱頭、花柱與雄蕊花藥。"
            },
            {
              "id": "D",
              "text": "(D) 花瓣的表皮細胞具有葉綠體",
              "isCorrect": false,
              "feedback": "多數花瓣表皮不以光合作用為主，圖也無法證明具葉綠體。"
            }
          ],
          "coreNote": "花內可同見雌雄蕊",
          "explanation": "看花朵構造圖（朱槿），一朵花裡面同時有雌蕊和雄蕊（兩性花），且花瓣5枚為雙子葉植物，選(C)最穩當。"
        },
        {
          "id": "q4",
          "source": "101年基測",
          "image": null,
          "stem": "小凡閱讀專門介紹臺灣維管束植物的書籍，她從此書中最可能無法獲得下列何者的詳細資料？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 在四類中找缺少真正維管束的類群",
              "isCorrect": true,
              "feedback": "抓到重點了！蘚苔植物無真正的維管束。"
            },
            {
              "id": "c2",
              "text": "🔍 以是否產生孢子來判斷有無維管束",
              "isCorrect": false,
              "feedback": "再核對題目指定的比較條件。蘚苔植物無真正的維管束。"
            },
            {
              "id": "c3",
              "text": "🔍 把蕨類與蘚苔都視為無維管束",
              "isCorrect": false,
              "feedback": "回頭找圖文提供的分類線索。蘚苔植物無真正的維管束。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 裸子植物",
              "isCorrect": false,
              "feedback": "裸子植物有維管束。"
            },
            {
              "id": "B",
              "text": "(B) 被子植物",
              "isCorrect": false,
              "feedback": "被子植物有維管束。"
            },
            {
              "id": "C",
              "text": "(C) 蘚苔植物",
              "isCorrect": true,
              "feedback": "蘚苔植物無真正的維管束。"
            },
            {
              "id": "D",
              "text": "(D) 蕨類植物。",
              "isCorrect": false,
              "feedback": "蕨類雖用孢子繁殖，仍有維管束。"
            }
          ],
          "coreNote": "維管束植物不含蘚苔",
          "explanation": "植物界四大類中，只有「蘚苔植物」沒有維管束，其餘蕨類、裸子、被子都有維管束！"
        },
        {
          "id": "q5",
          "source": "98年基測",
          "image": null,
          "stem": "下列關於植物特性的敘述，何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 蕨類植物多不具有孢子囊",
              "isCorrect": false,
              "feedback": "蕨類能形成孢子囊。"
            },
            {
              "id": "c2",
              "text": "🔍 同時比較四類植物的生殖構造",
              "isCorrect": true,
              "feedback": "抓到重點了！許多裸子植物具有毬果。"
            },
            {
              "id": "c3",
              "text": "🔍 蘚苔植物多 具有維管束",
              "isCorrect": false,
              "feedback": "蘚苔沒有真正的維管束。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 裸子植物多具有毬果",
              "isCorrect": true,
              "feedback": "許多裸子植物具有毬果。"
            },
            {
              "id": "B",
              "text": "(B) 蘚苔植物多 具有維管束",
              "isCorrect": false,
              "feedback": "蘚苔沒有真正的維管束。"
            },
            {
              "id": "C",
              "text": "(C) 蕨類植物多不具有孢子囊",
              "isCorrect": false,
              "feedback": "蕨類能形成孢子囊。"
            },
            {
              "id": "D",
              "text": "(D) 單子葉植物多不具有果實。",
              "isCorrect": false,
              "feedback": "單子葉是被子植物，可以結果。"
            }
          ],
          "coreNote": "裸子常有毬果不開花",
          "explanation": "(B)蘚苔無維管束；(C)蕨類葉背有孢子囊堆；(D)單子葉是被子植物，具有果實；只有(A)裸子植物多具毬果正確！"
        },
        {
          "id": "q6",
          "source": "97年基測",
          "image": "images/down_ch3/u4_q6.png",
          "stem": "小雪的爸爸拿了一張貴賓券邀全家一同去欣賞油桐樹花下音樂會，券上印有油桐樹的花，如下圖。下列關於油桐樹的敘述何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 不具有形成層",
              "isCorrect": false,
              "feedback": "油桐是木本雙子葉植物，可具形成層。"
            },
            {
              "id": "c2",
              "text": "🔍 維管束為散生狀",
              "isCorrect": false,
              "feedback": "散生維管束是典型單子葉莖的特徵。"
            },
            {
              "id": "c3",
              "text": "🔍 花朵是辨認被子植物的直接線索",
              "isCorrect": true,
              "feedback": "抓到重點了！油桐是開花植物，可由子房發育成果實。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 能結果實",
              "isCorrect": true,
              "feedback": "油桐是開花植物，可由子房發育成果實。"
            },
            {
              "id": "B",
              "text": "(B) 不具有形成層",
              "isCorrect": false,
              "feedback": "油桐是木本雙子葉植物，可具形成層。"
            },
            {
              "id": "C",
              "text": "(C) 維管束為散生狀",
              "isCorrect": false,
              "feedback": "散生維管束是典型單子葉莖的特徵。"
            },
            {
              "id": "D",
              "text": "(D) 屬於單子葉植物。",
              "isCorrect": false,
              "feedback": "油桐屬雙子葉植物。"
            }
          ],
          "coreNote": "開花植物受精可結果",
          "explanation": "圖中的油桐樹有花，因此可確認是被子植物，受精後子房可發育成果實。油桐為木本雙子葉植物，其莖可依靠形成層增加粗度。"
        },
        {
          "id": "q7",
          "source": "115年會考",
          "image": null,
          "stem": "穿山龍為一種藥用植物，也俗稱棒槌瓜，葉呈掌狀，花朵為白色，種子的構造具有翅。根據上述資訊，下列推論何者最合理？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 先看「花朵」，再判斷種子由什麼包裹",
              "isCorrect": true,
              "feedback": "抓到重點了！能開花表示屬被子植物，可形成果實。"
            },
            {
              "id": "c2",
              "text": "🔍 棒槌瓜的學名為穿山龍",
              "isCorrect": false,
              "feedback": "棒槌瓜和穿山龍是俗名，學名須依命名規則。"
            },
            {
              "id": "c3",
              "text": "🔍 成熟葉背可見孢子囊堆",
              "isCorrect": false,
              "feedback": "成熟葉背有孢子囊堆是常見蕨類特徵。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 棒槌瓜的學名為穿山龍",
              "isCorrect": false,
              "feedback": "棒槌瓜和穿山龍是俗名，學名須依命名規則。"
            },
            {
              "id": "B",
              "text": "(B) 成熟葉背可見孢子囊堆",
              "isCorrect": false,
              "feedback": "成熟葉背有孢子囊堆是常見蕨類特徵。"
            },
            {
              "id": "C",
              "text": "(C) 其植株具有果實的構造",
              "isCorrect": true,
              "feedback": "能開花表示屬被子植物，可形成果實。"
            },
            {
              "id": "D",
              "text": "(D) 其植株具有毬果的構造。",
              "isCorrect": false,
              "feedback": "毬果常見於裸子植物，與題中的花朵不同。"
            }
          ],
          "coreNote": "穿山龍有花會結果",
          "explanation": "題目說穿山龍有「白色花朵」和「種子」，會開花就是被子植物，一定具有「果實」構造！穿山龍跟棒槌瓜都是俗名，不是學名。"
        },
        {
          "id": "q8",
          "source": "94年基測",
          "image": "images/down_ch3/u4_q8.png",
          "stem": "下圖將植物依其特徵分成甲、乙、丙、丁四個家族。若有一植物具有維管束，且會產生裸露的種子，則此植物應屬於下列哪一家族？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 丙",
              "isCorrect": false,
              "feedback": "榕樹與杜鵑花是被子植物，種子包在果實內。"
            },
            {
              "id": "c2",
              "text": "🔍 找圖中舉例為松樹及紅豆杉的家族",
              "isCorrect": true,
              "feedback": "抓到重點了！松樹和紅豆杉是裸子植物，符合特徵。"
            },
            {
              "id": "c3",
              "text": "🔍 乙",
              "isCorrect": false,
              "feedback": "地錢與土馬騣屬蘚苔，沒有裸露種子。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲",
              "isCorrect": true,
              "feedback": "松樹和紅豆杉是裸子植物，符合特徵。"
            },
            {
              "id": "B",
              "text": "(B) 乙",
              "isCorrect": false,
              "feedback": "地錢與土馬騣屬蘚苔，沒有裸露種子。"
            },
            {
              "id": "C",
              "text": "(C) 丙",
              "isCorrect": false,
              "feedback": "榕樹與杜鵑花是被子植物，種子包在果實內。"
            },
            {
              "id": "D",
              "text": "(D) 丁。",
              "isCorrect": false,
              "feedback": "筆筒樹與山蘇花是蕨類，不產生種子。"
            }
          ],
          "coreNote": "有維管束裸種子是甲",
          "explanation": "有維管束、種子裸露（沒有果實包起來）就是「裸子植物」，對應到甲家族（松樹、紅豆杉）。"
        },
        {
          "id": "q9",
          "source": "96年基測",
          "image": "images/down_ch3/u4_q9.png",
          "stem": "依生物特徵將水稻、地錢、蕨類、松和杜鵑五種植物，分類如右上圖所示。若水稻屬於乙類，則乙類除了水稻以外，還應包括下列何者？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 地錢",
              "isCorrect": false,
              "feedback": "地錢屬蘚苔，不形成種子。"
            },
            {
              "id": "c2",
              "text": "🔍 蕨類",
              "isCorrect": false,
              "feedback": "蕨類以孢子繁殖，不形成種子。"
            },
            {
              "id": "c3",
              "text": "🔍 乙類同時形成種子和果實",
              "isCorrect": true,
              "feedback": "抓到重點了！水稻、杜鵑都能形成果實及種子。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 地錢",
              "isCorrect": false,
              "feedback": "地錢屬蘚苔，不形成種子。"
            },
            {
              "id": "B",
              "text": "(B) 蕨類",
              "isCorrect": false,
              "feedback": "蕨類以孢子繁殖，不形成種子。"
            },
            {
              "id": "C",
              "text": "(C) 松",
              "isCorrect": false,
              "feedback": "松有種子，但沒有果實。"
            },
            {
              "id": "D",
              "text": "(D) 杜鵑。",
              "isCorrect": true,
              "feedback": "水稻、杜鵑都能形成果實及種子。"
            }
          ],
          "coreNote": "水稻杜鵑同為被子",
          "explanation": "乙類是「形成種子且產生果實」的被子植物（開花植物），水稻屬於被子植物，選項裡只有杜鵑也是被子植物！"
        },
        {
          "id": "q10",
          "source": "97年基測",
          "image": null,
          "stem": "化石證據顯示，古生代石炭紀的地球上遍佈高大的羊齒類植物，此類植物有維管束，以葉背面孢子囊堆中繁殖。在現今的分類系統下，下列何者與這些羊齒類植物親緣關係最接近？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 兩項特徵一起判讀，排除種子植物和蘚苔",
              "isCorrect": true,
              "feedback": "抓到重點了！筆筒樹是有維管束且以孢子繁殖的蕨類。"
            },
            {
              "id": "c2",
              "text": "🔍 杜鵑花",
              "isCorrect": false,
              "feedback": "杜鵑花屬被子植物。"
            },
            {
              "id": "c3",
              "text": "🔍 蘇鐵",
              "isCorrect": false,
              "feedback": "蘇鐵是裸子植物，有種子。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 筆筒樹",
              "isCorrect": true,
              "feedback": "筆筒樹是有維管束且以孢子繁殖的蕨類。"
            },
            {
              "id": "B",
              "text": "(B) 杜鵑花",
              "isCorrect": false,
              "feedback": "杜鵑花屬被子植物。"
            },
            {
              "id": "C",
              "text": "(C) 蘇鐵",
              "isCorrect": false,
              "feedback": "蘇鐵是裸子植物，有種子。"
            },
            {
              "id": "D",
              "text": "(D) 地錢。",
              "isCorrect": false,
              "feedback": "地錢不具真正維管束。"
            }
          ],
          "coreNote": "有維管葉背孢子找蕨類",
          "explanation": "題目描述有維管束、葉背有孢子囊堆，就是蕨類植物；選項中筆筒樹是蕨類，親緣最近。"
        },
        {
          "id": "q11",
          "source": "96年基測",
          "image": "images/down_ch3/u4_q11.png",
          "stem": "開花植物可分為單子葉植物與雙子葉植物，兩者可由葉脈分布，莖內維管束排列方式以及子葉數目作區分。根據下圖，下列選項何者為單子葉植物的特徵？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 1a、2a、3a",
              "isCorrect": false,
              "feedback": "2a的維管束呈環列。"
            },
            {
              "id": "c2",
              "text": "🔍 以1a、2b、3a對照單子葉三個特徵",
              "isCorrect": true,
              "feedback": "抓到重點了！平行脈、散生維管束與一枚子葉皆符合。"
            },
            {
              "id": "c3",
              "text": "🔍 1a、2b、3b",
              "isCorrect": false,
              "feedback": "3b有兩枚子葉。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 1a、2b、3a",
              "isCorrect": true,
              "feedback": "平行脈、散生維管束與一枚子葉皆符合。"
            },
            {
              "id": "B",
              "text": "(B) 1a、2b、3b",
              "isCorrect": false,
              "feedback": "3b有兩枚子葉。"
            },
            {
              "id": "C",
              "text": "(C) 1a、2a、3a",
              "isCorrect": false,
              "feedback": "2a的維管束呈環列。"
            },
            {
              "id": "D",
              "text": "(D) 1b、2b、3b。",
              "isCorrect": false,
              "feedback": "1b是網狀脈，3b還有兩枚子葉。"
            }
          ],
          "coreNote": "平行脈散生束一子葉",
          "explanation": "單子葉植物口訣：平行脈（1a）、莖維管束散生狀（2b）、1枚子葉（3a），合起來就是(A)！"
        },
        {
          "id": "q12",
          "source": "95年基測",
          "image": null,
          "stem": "小美在一棵高大的樟樹下發現了一株植物，葉呈羽狀複葉，葉背有數百顆咖啡色的圓點，推測其為下列何種植物？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 地錢",
              "isCorrect": false,
              "feedback": "地錢的葉狀體不是題述羽狀複葉。"
            },
            {
              "id": "c2",
              "text": "🔍 鳳仙花",
              "isCorrect": false,
              "feedback": "鳳仙花為被子植物，葉背不形成蕨類孢子囊堆。"
            },
            {
              "id": "c3",
              "text": "🔍 找最能解釋葉背規則褐點的類群",
              "isCorrect": true,
              "feedback": "抓到重點了！小毛蕨的葉背可見孢子囊堆，符合題述。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 地錢",
              "isCorrect": false,
              "feedback": "地錢的葉狀體不是題述羽狀複葉。"
            },
            {
              "id": "B",
              "text": "(B) 鳳仙花",
              "isCorrect": false,
              "feedback": "鳳仙花為被子植物，葉背不形成蕨類孢子囊堆。"
            },
            {
              "id": "C",
              "text": "(C) 蒲公英",
              "isCorrect": false,
              "feedback": "蒲公英以開花結種繁殖。"
            },
            {
              "id": "D",
              "text": "(D) 小毛蕨。",
              "isCorrect": true,
              "feedback": "小毛蕨的葉背可見孢子囊堆，符合題述。"
            }
          ],
          "coreNote": "羽狀葉背圓點是孢子囊堆",
          "explanation": "題文的羽狀複葉與葉背大量褐色圓點，與小毛蕨的形態相符。圓點可解釋為孢子囊堆，故四個選項中小毛蕨最合理。"
        },
        {
          "id": "q13",
          "source": "96年基測",
          "image": "images/down_ch3/u4_q13.png",
          "stem": "右圖為一片天竺葵的葉子，根據該圖，下列敘述何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 先辨認葉脈分枝成網的特徵",
              "isCorrect": true,
              "feedback": "抓到重點了！網狀葉脈符合雙子葉，天竺葵也是雙子葉植物。"
            },
            {
              "id": "c2",
              "text": "🔍 天竺葵莖部的維管束呈散狀排列",
              "isCorrect": false,
              "feedback": "天竺葵的莖維管束典型呈環狀排列。"
            },
            {
              "id": "c3",
              "text": "🔍 天竺葵若開花，花瓣為3的倍數",
              "isCorrect": false,
              "feedback": "花瓣為三的倍數是典型單子葉線索。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 天竺葵莖部的維管束呈散狀排列",
              "isCorrect": false,
              "feedback": "天竺葵的莖維管束典型呈環狀排列。"
            },
            {
              "id": "B",
              "text": "(B) 天竺葵若開花，花瓣為3的倍數",
              "isCorrect": false,
              "feedback": "花瓣為三的倍數是典型單子葉線索。"
            },
            {
              "id": "C",
              "text": "(C) 天竺葵的葉脈中只包含木質部",
              "isCorrect": false,
              "feedback": "葉脈也包含韌皮部。"
            },
            {
              "id": "D",
              "text": "(D) 天竺葵屬於雙子葉植物。",
              "isCorrect": true,
              "feedback": "網狀葉脈符合雙子葉，天竺葵也是雙子葉植物。"
            }
          ],
          "coreNote": "網狀葉脈支持雙子葉",
          "explanation": "看葉片是網狀脈，這是「雙子葉植物」的特徵！雙子葉莖維管束環狀、花瓣4或5的倍數，所以(D)正確。"
        },
        {
          "id": "q14",
          "source": "103年會考",
          "image": null,
          "stem": "某研究機構估計出臺灣各類別的植物物種數量百分比，其中蘚苔植物占26.1%、蕨類植物占10.9%、裸子植物占1.5%、被子植物占61.5%。根據此數據分析，下列何者所涵蓋的物種數量百分比最合理？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 沒有維管束的植物占37.0%",
              "isCorrect": false,
              "feedback": "蕨類有維管束，無維管束只計蘚苔26.1%。"
            },
            {
              "id": "c2",
              "text": "🔍 扣除被子植物61.5%",
              "isCorrect": true,
              "feedback": "抓到重點了！蘚苔、蕨類與裸子相加為38.5%。"
            },
            {
              "id": "c3",
              "text": "🔍 雙子葉植物占61.5%",
              "isCorrect": false,
              "feedback": "61.5%是全部被子植物，還包括單子葉。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 雙子葉植物占61.5%",
              "isCorrect": false,
              "feedback": "61.5%是全部被子植物，還包括單子葉。"
            },
            {
              "id": "B",
              "text": "(B) 不會開花的植物占38.5%",
              "isCorrect": true,
              "feedback": "蘚苔、蕨類與裸子相加為38.5%。"
            },
            {
              "id": "C",
              "text": "(C) 沒有維管束的植物占37.0%",
              "isCorrect": false,
              "feedback": "蕨類有維管束，無維管束只計蘚苔26.1%。"
            },
            {
              "id": "D",
              "text": "(D) 可產生果實的植物占63.0%。",
              "isCorrect": false,
              "feedback": "只有被子植物結果，應是61.5%。"
            }
          ],
          "coreNote": "不開花比例是三類相加",
          "explanation": "只有被子植物（61.5%）會開花，不會開花的植物包含蘚苔＋蕨類＋裸子＝26.1%＋10.9%＋1.5%＝38.5%，所以(B)正確！"
        },
        {
          "id": "q15",
          "source": "99年基測",
          "image": "images/down_ch3/u4_q15.png",
          "stem": "左下圖為不同生物局部外形示意圖及其特徵。若將甲、乙、丙分為一組，丁為另一組，則下列何者是此分類的依據？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 是否具有果實",
              "isCorrect": false,
              "feedback": "乙蕨類、丙裸子植物也沒有果實。"
            },
            {
              "id": "c2",
              "text": "🔍 是否利用孢子繁殖",
              "isCorrect": false,
              "feedback": "乙與丁都能以孢子繁殖。"
            },
            {
              "id": "c3",
              "text": "🔍 找甲乙丙都有而丁沒有的構造",
              "isCorrect": true,
              "feedback": "抓到重點了！前三是植物，丁有菌絲而無葉綠體。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 是否具有果實",
              "isCorrect": false,
              "feedback": "乙蕨類、丙裸子植物也沒有果實。"
            },
            {
              "id": "B",
              "text": "(B) 是否具有葉綠體",
              "isCorrect": true,
              "feedback": "前三是植物，丁有菌絲而無葉綠體。"
            },
            {
              "id": "C",
              "text": "(C) 是否利用孢子繁殖",
              "isCorrect": false,
              "feedback": "乙與丁都能以孢子繁殖。"
            },
            {
              "id": "D",
              "text": "(D) 是否利用種子繁殖。",
              "isCorrect": false,
              "feedback": "乙蕨類不形成種子，無法和甲丙一起依此分組。"
            }
          ],
          "coreNote": "前三有葉綠體真菌沒有",
          "explanation": "甲（被子植物）、乙（蕨類植物）、丙（裸子植物）都是植物，都有「葉綠體」；丁（有菌絲的真菌）沒有葉綠體，所以分類依據是「是否具有葉綠體」！"
        },
        {
          "id": "q16",
          "source": "102年基測",
          "image": "images/down_ch3/u4_q16.png",
          "stem": "右上圖為某園區植物的分布圖，小庭到此園區觀察不同植物的種子並作記錄，依此圖的標示，推測她在哪兩區可記錄到最多不同種類的種子？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 園區只有開花植物和裸子植物兩區有種子",
              "isCorrect": true,
              "feedback": "抓到重點了！甲被子植物、丁裸子植物都產生種子。"
            },
            {
              "id": "c2",
              "text": "🔍 甲、丙",
              "isCorrect": false,
              "feedback": "丙的蘚苔不產生種子。"
            },
            {
              "id": "c3",
              "text": "🔍 乙、丙",
              "isCorrect": false,
              "feedback": "乙蕨類和丙蘚苔都沒有種子。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲、丙",
              "isCorrect": false,
              "feedback": "丙的蘚苔不產生種子。"
            },
            {
              "id": "B",
              "text": "(B) 甲、丁",
              "isCorrect": true,
              "feedback": "甲被子植物、丁裸子植物都產生種子。"
            },
            {
              "id": "C",
              "text": "(C) 乙、丙",
              "isCorrect": false,
              "feedback": "乙蕨類和丙蘚苔都沒有種子。"
            },
            {
              "id": "D",
              "text": "(D) 乙、丁。",
              "isCorrect": false,
              "feedback": "丁可找到種子，乙蕨類不產生種子。"
            }
          ],
          "coreNote": "找種子先找開花與裸子",
          "explanation": "圖中的甲是開花植物區，丁是裸子植物區，兩區的植物能形成種子。乙蕨類與丙蘚苔皆不形成種子，所以應選甲和丁。"
        },
        {
          "id": "q17",
          "source": "110年會考",
          "image": null,
          "stem": "下列為四本書的書名，每本書的書名分別顯示出所要介紹的內容，書中會列舉一些植物詳細說明其特徵，則哪一本書最不可能以蘇鐵作為這些植物的主要例子？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 《毬果構造解析》",
              "isCorrect": false,
              "feedback": "蘇鐵可有毬果狀的生殖構造，適合討論。"
            },
            {
              "id": "c2",
              "text": "🔍 看哪本書以裸子植物所缺的花朵為主",
              "isCorrect": true,
              "feedback": "抓到重點了！蘇鐵是裸子植物，沒有真正的花。"
            },
            {
              "id": "c3",
              "text": "🔍 《種子的傳播》",
              "isCorrect": false,
              "feedback": "蘇鐵有種子，可出現在種子傳播書中。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 《花朵圖鑑》",
              "isCorrect": true,
              "feedback": "蘇鐵是裸子植物，沒有真正的花。"
            },
            {
              "id": "B",
              "text": "(B) 《種子的傳播》",
              "isCorrect": false,
              "feedback": "蘇鐵有種子，可出現在種子傳播書中。"
            },
            {
              "id": "C",
              "text": "(C) 《毬果構造解析》",
              "isCorrect": false,
              "feedback": "蘇鐵可有毬果狀的生殖構造，適合討論。"
            },
            {
              "id": "D",
              "text": "(D) 《維管束植物簡介》。",
              "isCorrect": false,
              "feedback": "蘇鐵具有維管束。"
            }
          ],
          "coreNote": "蘇鐵裸子不列花朵圖鑑",
          "explanation": "蘇鐵是裸子植物，裸子植物「不會開花」，所以最不可能出現在《花朵圖鑑》裡。"
        },
        {
          "id": "q18",
          "source": "108年會考",
          "image": null,
          "stem": "已知仙人掌有針狀葉及肥厚可儲水的莖，並可開花結果。根據上述說明，有關仙人掌的分類及其依據，下列何者最合理？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 屬於裸子植物，因具有果實",
              "isCorrect": false,
              "feedback": "有真正的果實支持被子植物。"
            },
            {
              "id": "c2",
              "text": "🔍 屬於裸子植物，因具有針狀葉",
              "isCorrect": false,
              "feedback": "針狀葉可減少失水，不能據此判為裸子。"
            },
            {
              "id": "c3",
              "text": "🔍 分類證據是花與果實",
              "isCorrect": true,
              "feedback": "抓到重點了！仙人掌的花和果實支持歸為被子植物。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 屬於裸子植物，因具有果實",
              "isCorrect": false,
              "feedback": "有真正的果實支持被子植物。"
            },
            {
              "id": "B",
              "text": "(B) 屬於裸子植物，因具有針狀葉",
              "isCorrect": false,
              "feedback": "針狀葉可減少失水，不能據此判為裸子。"
            },
            {
              "id": "C",
              "text": "(C) 屬於被子植物，因具有花的構造",
              "isCorrect": true,
              "feedback": "仙人掌的花和果實支持歸為被子植物。"
            },
            {
              "id": "D",
              "text": "(D) 屬於被子植物，因具有特殊功能的莖。",
              "isCorrect": false,
              "feedback": "儲水莖是適應特徵，並非判斷被子植物的條件。"
            }
          ],
          "coreNote": "仙人掌開花屬被子",
          "explanation": "仙人掌會「開花結果」，只要會開花結果就是「被子植物」，跟針狀葉或儲水莖無關。"
        },
        {
          "id": "q19",
          "source": "106年會考",
          "image": "images/down_ch3/u4_q19.png",
          "stem": "附圖為銀杏（學名：Ginkgo biloba）的示意圖，已知銀杏屬於裸子植物，其種子俗稱為白果，白果及銀杏葉可用於食用及環境美化。下列關於銀杏的推論，何者正確？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 把白果的俗名和實際構造分開",
              "isCorrect": true,
              "feedback": "抓到重點了！白果是銀杏種子，外層肉質也不是果皮。"
            },
            {
              "id": "c2",
              "text": "🔍 Ginkgo為形容詞",
              "isCorrect": false,
              "feedback": "Ginkgo在二名法中是屬名。"
            },
            {
              "id": "c3",
              "text": "🔍 屬於單子葉植物",
              "isCorrect": false,
              "feedback": "單子葉屬被子植物，銀杏屬裸子植物。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) Ginkgo為形容詞",
              "isCorrect": false,
              "feedback": "Ginkgo在二名法中是屬名。"
            },
            {
              "id": "B",
              "text": "(B) 屬於單子葉植物",
              "isCorrect": false,
              "feedback": "單子葉屬被子植物，銀杏屬裸子植物。"
            },
            {
              "id": "C",
              "text": "(C) 不具有果實的構造",
              "isCorrect": true,
              "feedback": "白果是銀杏種子，外層肉質也不是果皮。"
            },
            {
              "id": "D",
              "text": "(D) 白果為開花後產生。",
              "isCorrect": false,
              "feedback": "銀杏沒有真正的花。"
            }
          ],
          "coreNote": "銀杏白果實為裸種子",
          "explanation": "銀杏是裸子植物，裸子植物「沒有果實」（白果其實是裸露的種子），而且不會開花，所以(C)正確。"
        }
      ]
    },
    {
      "id": "down_ch3_u5",
      "title": "（五）動物界",
      "defaultRequiredCount": 6,
      "focusTitle": "📖 講義重點整理（五）動物界",
      "focusLines": [
        "(五)動物界"
      ],
      "focusTable": {
        "headers": [
          " ",
          "魚類",
          "兩生類",
          "爬蟲類",
          "鳥類",
          "哺乳類"
        ],
        "rows": [
          [
            "呼吸",
            "鰓",
            "鰓\n肺+皮膚",
            "肺",
            "肺",
            "肺"
          ],
          [
            "受精",
            "多體外受精",
            "多體外受精",
            "體內受精",
            "體內受精",
            "體內受精"
          ],
          [
            "生殖",
            "多為卵生",
            "多為卵生",
            "多為卵生",
            "卵生",
            "多為胎生，\n少部分為卵生"
          ],
          [
            "體溫",
            "變溫(=外溫)",
            "變溫",
            "變溫",
            "恆溫(=內溫)",
            "恆溫"
          ],
          [
            "特徵",
            "軟骨:鰓裂\n硬骨:鰓蓋",
            "1.皮膚薄而溼潤\n2.需生活於水附近",
            "防水分散失:\n角質層、鱗片、骨板",
            "1.羽毛\n2.骨頭中空\n3.氣囊\n4.眼有瞬膜",
            "哺乳"
          ],
          [
            "例子",
            "軟骨:鯊魚、魟魚\n硬骨:彈塗魚、海馬",
            "山椒魚、蠑螈、蛙、蟾",
            "鱷魚、烏龜、蜥蜴、壁虎",
            "企鵝、鴕鳥、雞",
            "卵生:鴨嘴獸、針鼴\n有袋類:無尾熊、袋鼠\n飛行:蝙蝠\n水生:鯨魚、海豚"
          ]
        ]
      },
      "focusImage": "images/down_ch3/focus_u5.png",
      "questions": [
        {
          "id": "q1",
          "source": "90年基測",
          "image": "images/down_ch3/u5_q1.png",
          "stem": "小明將6種生物（蝸牛、海葵、蜘蛛；錦蛇、青蛙、麻雀）依某一標準作分類，結果如下圖，下列何者是他所依據的分類標準？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 受精方式的不同",
              "isCorrect": false,
              "feedback": "青蛙與錦蛇受精方式不同卻同組。"
            },
            {
              "id": "c2",
              "text": "🔍 上組無脊椎骨，下組全有",
              "isCorrect": true,
              "feedback": "抓到重點了！蝸牛、海葵、蜘蛛無脊椎骨，錦蛇、青蛙、麻雀有。"
            },
            {
              "id": "c3",
              "text": "🔍 體溫是否恆定",
              "isCorrect": false,
              "feedback": "錦蛇與麻雀體溫調節類型不同卻在同組。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 脊椎骨的有無",
              "isCorrect": true,
              "feedback": "蝸牛、海葵、蜘蛛無脊椎骨，錦蛇、青蛙、麻雀有。"
            },
            {
              "id": "B",
              "text": "(B) 體溫是否恆定",
              "isCorrect": false,
              "feedback": "錦蛇與麻雀體溫調節類型不同卻在同組。"
            },
            {
              "id": "C",
              "text": "(C) 受精方式的不同",
              "isCorrect": false,
              "feedback": "青蛙與錦蛇受精方式不同卻同組。"
            },
            {
              "id": "D",
              "text": "(D) 生殖方式的不同。",
              "isCorrect": false,
              "feedback": "生殖方式不足以切出圖中的兩組。"
            }
          ],
          "coreNote": "先問有無脊椎骨",
          "explanation": "上面那組（蝸牛、海葵、蜘蛛）都沒有脊椎骨，下面那組（錦蛇、青蛙、麻雀）都有脊椎骨，分類標準就是「脊椎骨的有無」。"
        },
        {
          "id": "q2",
          "source": "113年會考",
          "image": null,
          "stem": "已知刺絲胞動物皆生活在水中。小花看到某網友提到：「所有刺絲胞動物都生活在海洋中。例如海月水母就是一種生活在海洋中的刺絲胞動物」，若小花想驗證「所有刺絲胞動物都生活在海洋中」這句話是否成立，則下列何種方法最能達到此目的？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 從海洋中找到越多例子就能排除所有淡水例子",
              "isCorrect": false,
              "feedback": "再核對題目指定的比較條件。淡水水螅就是足以反駁全稱敘述的例子。"
            },
            {
              "id": "c2",
              "text": "🔍 只辨認有無刺絲胞，不查生活環境",
              "isCorrect": false,
              "feedback": "回頭找圖文提供的分類線索。淡水水螅就是足以反駁全稱敘述的例子。"
            },
            {
              "id": "c3",
              "text": "🔍 要檢驗「所有」，找一個不在海洋的例子",
              "isCorrect": true,
              "feedback": "抓到重點了！淡水水螅就是足以反駁全稱敘述的例子。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 從海洋中找到海月水母",
              "isCorrect": false,
              "feedback": "找到海洋例子不排除淡水中也有。"
            },
            {
              "id": "B",
              "text": "(B) 從海月水母身上找到刺絲胞",
              "isCorrect": false,
              "feedback": "辨認刺絲胞不等於證明棲地只在海洋。"
            },
            {
              "id": "C",
              "text": "(C) 從淡水中找到一種刺絲胞動物",
              "isCorrect": true,
              "feedback": "淡水水螅就是足以反駁全稱敘述的例子。"
            },
            {
              "id": "D",
              "text": "(D) 從海洋中找到很多種刺絲胞動物。",
              "isCorrect": false,
              "feedback": "許多海洋例子仍不能排除淡水反例。"
            }
          ],
          "coreNote": "一個淡水反例即可推翻",
          "explanation": "要推翻「所有刺絲胞動物都住在海洋裡」這句話，只要找出一個反例——在「淡水」裡找到刺絲胞動物（例如水螅），就能立刻證明這句話不成立！"
        },
        {
          "id": "q3",
          "source": "97年基測",
          "image": null,
          "stem": "有一動物的體表光滑溼潤，具有四肢及長尾，常於夜晚出沒於溪流旁的苔蘚地上，其幼體利用鰓呼吸，這種生物最可能是下列哪一種動物？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 四肢、溼潤皮膚與幼體用鰓一起判讀",
              "isCorrect": true,
              "feedback": "抓到重點了！兩生類如蠑螈常具濕潤皮膚，幼體用鰓。"
            },
            {
              "id": "c2",
              "text": "🔍 魚類",
              "isCorrect": false,
              "feedback": "魚用鰓，但一般不具題示的四肢。"
            },
            {
              "id": "c3",
              "text": "🔍 鳥類",
              "isCorrect": false,
              "feedback": "鳥類以肺呼吸，具羽毛。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 魚類",
              "isCorrect": false,
              "feedback": "魚用鰓，但一般不具題示的四肢。"
            },
            {
              "id": "B",
              "text": "(B) 兩生類",
              "isCorrect": true,
              "feedback": "兩生類如蠑螈常具濕潤皮膚，幼體用鰓。"
            },
            {
              "id": "C",
              "text": "(C) 鳥類",
              "isCorrect": false,
              "feedback": "鳥類以肺呼吸，具羽毛。"
            },
            {
              "id": "D",
              "text": "(D) 爬蟲類。",
              "isCorrect": false,
              "feedback": "爬蟲類用肺呼吸，通常有能減少失水的表皮。"
            }
          ],
          "coreNote": "濕皮四肢幼體鰓呼吸",
          "explanation": "幼體用鰓呼吸、成體皮膚溼潤需靠水邊、有四肢與長尾，符合兩生類特徵（例如山椒魚、蠑螈）。"
        },
        {
          "id": "q4",
          "source": "94年基測",
          "image": null,
          "stem": "童話故事中，鯉魚國的公主喝下巫婆給的魔藥後，由「魚類」變成「人類」。此種生理構造的轉變，由生物學的觀點判斷，下表中何者為合理的描述？",
          "table": {
            "headers": [
              "代號",
              "描述"
            ],
            "rows": [
              [
                "甲",
                "體外受精變為體內受精"
              ],
              [
                "乙",
                "體表的鱗片變為外骨骼"
              ],
              [
                "丙",
                "無性生殖變為有性生殖"
              ],
              [
                "丁",
                "呼吸器官由鰓變為肺"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 乙、丙",
              "isCorrect": false,
              "feedback": "乙不符人的體表，丙也錯，兩者本來都可有性生殖。"
            },
            {
              "id": "c2",
              "text": "🔍 辨認甲的受精方式與丁的呼吸器官",
              "isCorrect": true,
              "feedback": "抓到重點了！鯉魚到人類可比較體外轉體內受精、鰓轉肺。"
            },
            {
              "id": "c3",
              "text": "🔍 甲、乙",
              "isCorrect": false,
              "feedback": "甲合理，乙把人的體表誤判為外骨骼。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲、乙",
              "isCorrect": false,
              "feedback": "甲合理，乙把人的體表誤判為外骨骼。"
            },
            {
              "id": "B",
              "text": "(B) 甲、丁",
              "isCorrect": true,
              "feedback": "鯉魚到人類可比較體外轉體內受精、鰓轉肺。"
            },
            {
              "id": "C",
              "text": "(C) 乙、丙",
              "isCorrect": false,
              "feedback": "乙不符人的體表，丙也錯，兩者本來都可有性生殖。"
            },
            {
              "id": "D",
              "text": "(D) 丙、丁。",
              "isCorrect": false,
              "feedback": "丁合理，但丙所說由無性變有性不符鯉魚。"
            }
          ],
          "coreNote": "鯉魚體外鰓人類體內肺",
          "explanation": "魚變成人（哺乳類）：受精方式從體外受精變體內受精（甲對），呼吸從鰓變肺（丁對）；鱗片不是變外骨骼，也不是原本無性生殖。"
        },
        {
          "id": "q5",
          "source": "90年基測",
          "image": null,
          "stem": "箱內有一隻動物，可能是老鼠、白鷺鷥、烏龜或青蛙其中一種。為了讓同學猜中箱內是何種動物，哈娜給了一個提示︰「牠的卵有殼」。如果同學可以再提一個問題，下列哪一個最有助於同學猜中箱內的動物？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 「牠是肉食動物嗎？」",
              "isCorrect": false,
              "feedback": "兩者的飲食可能有重疊。"
            },
            {
              "id": "c2",
              "text": "🔍 「牠是脊椎動物嗎？」",
              "isCorrect": false,
              "feedback": "白鷺鷥和烏龜都有脊椎骨。"
            },
            {
              "id": "c3",
              "text": "🔍 排除鼠和蛙，用能區分鳥龜的線索",
              "isCorrect": true,
              "feedback": "抓到重點了！白鷺鷥是內溫，烏龜是外溫，最能分辨。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 「牠是恆溫動物嗎？」",
              "isCorrect": true,
              "feedback": "白鷺鷥是內溫，烏龜是外溫，最能分辨。"
            },
            {
              "id": "B",
              "text": "(B) 「牠是肉食動物嗎？」",
              "isCorrect": false,
              "feedback": "兩者的飲食可能有重疊。"
            },
            {
              "id": "C",
              "text": "(C) 「牠是脊椎動物嗎？」",
              "isCorrect": false,
              "feedback": "白鷺鷥和烏龜都有脊椎骨。"
            },
            {
              "id": "D",
              "text": "(D) 「牠是陸生動物嗎？」",
              "isCorrect": false,
              "feedback": "兩者都可在陸地活動，不能穩定區分。"
            }
          ],
          "coreNote": "卵有殼再問是否恆溫",
          "explanation": "「卵有殼」篩掉胎生的老鼠和卵無殼的青蛙，剩下白鷺鷥（鳥類）和烏龜（爬蟲類）；問「是不是恆溫動物」就能立刻把鳥類（恆溫）和爬蟲類（變溫）分出來！"
        },
        {
          "id": "q6",
          "source": "91年基測",
          "image": "images/down_ch3/u5_q6.png",
          "stem": "如圖所示，將六種生物分成兩類，下列何者為其分類的依據？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 各組分別核對六種動物的受精場所",
              "isCorrect": true,
              "feedback": "抓到重點了！上組三者體外受精，下組三者體內受精。"
            },
            {
              "id": "c2",
              "text": "🔍 脊椎骨的有無",
              "isCorrect": false,
              "feedback": "海葵和蜘蛛都無脊椎，卻在不同組。"
            },
            {
              "id": "c3",
              "text": "🔍 體溫是否恆定",
              "isCorrect": false,
              "feedback": "麻雀與錦蛇的體溫調節不同，卻同組。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 脊椎骨的有無",
              "isCorrect": false,
              "feedback": "海葵和蜘蛛都無脊椎，卻在不同組。"
            },
            {
              "id": "B",
              "text": "(B) 體溫是否恆定",
              "isCorrect": false,
              "feedback": "麻雀與錦蛇的體溫調節不同，卻同組。"
            },
            {
              "id": "C",
              "text": "(C) 生殖方式的不同",
              "isCorrect": false,
              "feedback": "多個例子都是卵生，不能按生殖方式分出圖示兩組。"
            },
            {
              "id": "D",
              "text": "(D) 受精方式的不同。",
              "isCorrect": true,
              "feedback": "上組三者體外受精，下組三者體內受精。"
            }
          ],
          "coreNote": "上組體外下組體內受精",
          "explanation": "依題目所列動物常見的受精方式，鮭魚、海葵及青蛙歸入體外受精；錦蛇、蜘蛛及麻雀歸入體內受精。兩組各含有脊椎和無脊椎動物，不能用脊椎有無得到此分組。"
        },
        {
          "id": "q7",
          "source": "93年基測",
          "image": null,
          "stem": "阿寶觀賞海豚精采的表演時，不禁讚嘆：「好聰明的魚啊！」。關於這句話的描述，下列何者最合理？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 正確，海豚用肺呼吸是高等的魚類",
              "isCorrect": false,
              "feedback": "海豚用肺呼吸，但牠屬哺乳類。"
            },
            {
              "id": "c2",
              "text": "🔍 用哺乳與呼吸器官分類，別只看會游泳",
              "isCorrect": true,
              "feedback": "抓到重點了！海豚雖游泳，仍是用肺呼吸、哺乳的哺乳動物。"
            },
            {
              "id": "c3",
              "text": "🔍 正確，海豚是智商很高的魚",
              "isCorrect": false,
              "feedback": "智力無法把海豚歸為魚類。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 正確，海豚是智商很高的魚",
              "isCorrect": false,
              "feedback": "智力無法把海豚歸為魚類。"
            },
            {
              "id": "B",
              "text": "(B) 正確，海豚用肺呼吸是高等的魚類",
              "isCorrect": false,
              "feedback": "海豚用肺呼吸，但牠屬哺乳類。"
            },
            {
              "id": "C",
              "text": "(C) 錯誤，海豚會游泳但非魚類",
              "isCorrect": true,
              "feedback": "海豚雖游泳，仍是用肺呼吸、哺乳的哺乳動物。"
            },
            {
              "id": "D",
              "text": "(D) 海豚用鰓呼吸但非魚類。",
              "isCorrect": false,
              "feedback": "海豚以肺呼吸，沒有鰓。"
            }
          ],
          "coreNote": "海豚肺呼吸又會哺乳",
          "explanation": "海豚用「肺」呼吸、胎生且會分泌乳汁哺乳，是水生的「哺乳類」，不是魚類喔！"
        },
        {
          "id": "q8",
          "source": "91年基測",
          "image": "images/down_ch3/u5_q8.png",
          "stem": "瓦拉將生物依其不同的特性分類如下表，豬在下列檢索表中應置於哪一位置？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 甲",
              "isCorrect": false,
              "feedback": "甲位於卵生分支，豬為胎生。"
            },
            {
              "id": "c2",
              "text": "🔍 乙",
              "isCorrect": false,
              "feedback": "乙也位於卵生分支。"
            },
            {
              "id": "c3",
              "text": "🔍 依檢索順序選非卵生、肺、陸地",
              "isCorrect": true,
              "feedback": "抓到重點了！豬非卵生、用肺呼吸、在陸地生活，抵達丁。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲",
              "isCorrect": false,
              "feedback": "甲位於卵生分支，豬為胎生。"
            },
            {
              "id": "B",
              "text": "(B) 乙",
              "isCorrect": false,
              "feedback": "乙也位於卵生分支。"
            },
            {
              "id": "C",
              "text": "(C) 丙",
              "isCorrect": false,
              "feedback": "丙的條件是用肺呼吸並在水中生活。"
            },
            {
              "id": "D",
              "text": "(D) 丁",
              "isCorrect": true,
              "feedback": "豬非卵生、用肺呼吸、在陸地生活，抵達丁。"
            }
          ],
          "coreNote": "豬非卵生肺呼吸住陸地",
          "explanation": "豬是胎生（非卵生）、用肺呼吸、在陸地生活，照著檢索表走會落在「丁」。"
        },
        {
          "id": "q9",
          "source": "90年基測",
          "image": null,
          "stem": "在分類上，我們將蝴蝶和草蝦歸為一類，那麼依此原則，蚊子可和下列哪一種動物歸為同一類？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 由蝴蝶和草蝦找共同的動物門",
              "isCorrect": true,
              "feedback": "抓到重點了！螃蟹和蚊子都有分節的附肢，屬節肢動物。"
            },
            {
              "id": "c2",
              "text": "🔍 蝌蚪",
              "isCorrect": false,
              "feedback": "蝌蚪是兩生類幼體，有脊椎。"
            },
            {
              "id": "c3",
              "text": "🔍 蛤蜊",
              "isCorrect": false,
              "feedback": "蛤蜊屬軟體動物。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 螃蟹",
              "isCorrect": true,
              "feedback": "螃蟹和蚊子都有分節的附肢，屬節肢動物。"
            },
            {
              "id": "B",
              "text": "(B) 蝌蚪",
              "isCorrect": false,
              "feedback": "蝌蚪是兩生類幼體，有脊椎。"
            },
            {
              "id": "C",
              "text": "(C) 蛤蜊",
              "isCorrect": false,
              "feedback": "蛤蜊屬軟體動物。"
            },
            {
              "id": "D",
              "text": "(D) 海馬。",
              "isCorrect": false,
              "feedback": "海馬屬魚類，有脊椎。"
            }
          ],
          "coreNote": "昆蟲與螃蟹同為節肢",
          "explanation": "蝴蝶和草蝦都是「節肢動物門」，蚊子也是節肢動物，選項裡只有螃蟹是節肢動物（蝌蚪兩生類、蛤蜊軟體動物、海馬魚類）。"
        },
        {
          "id": "q10",
          "source": "98年基測",
          "image": "images/down_ch3/u5_q10.png",
          "stem": "某動物生長於海洋中，具有管足，體壁內具有許多骨片，外形示意圖如附圖。依照目前使用的動物分類原則，此動物最有可能被歸類在下列哪一類？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 節肢動物",
              "isCorrect": false,
              "feedback": "節肢動物靠分節附肢活動。"
            },
            {
              "id": "c2",
              "text": "🔍 用管足和體壁骨片兩個線索",
              "isCorrect": true,
              "feedback": "抓到重點了！海星類有管足，體壁含骨片，屬棘皮動物。"
            },
            {
              "id": "c3",
              "text": "🔍 軟體動物",
              "isCorrect": false,
              "feedback": "軟體動物沒有典型的棘皮動物管足。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 軟體動物",
              "isCorrect": false,
              "feedback": "軟體動物沒有典型的棘皮動物管足。"
            },
            {
              "id": "B",
              "text": "(B) 節肢動物",
              "isCorrect": false,
              "feedback": "節肢動物靠分節附肢活動。"
            },
            {
              "id": "C",
              "text": "(C) 棘皮動物",
              "isCorrect": true,
              "feedback": "海星類有管足，體壁含骨片，屬棘皮動物。"
            },
            {
              "id": "D",
              "text": "(D) 脊椎動物。",
              "isCorrect": false,
              "feedback": "體壁骨片不等於脊椎骨。"
            }
          ],
          "coreNote": "管足加體壁骨片是棘皮",
          "explanation": "看到「管足」和「體壁內有骨片」（海星外形），就是棘皮動物門的招牌特徵！"
        },
        {
          "id": "q11",
          "source": "97年基測",
          "image": null,
          "stem": "假設阿俞在探險途中遇見一種奇異的生物，其特徵如下：(一)頭部具有三對附肢；(二)以針狀口器攝食，排泄物則由肛門排出；(三)身體細長，可分為五個體節；(四)身體側面有十對步足，可以快速行走。依照目前使用的動物分類原則，這種生物最可能被歸在下列哪一類？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 軟體動物",
              "isCorrect": false,
              "feedback": "軟體動物沒有這樣多對步足的體制。"
            },
            {
              "id": "c2",
              "text": "🔍 棘皮動物",
              "isCorrect": false,
              "feedback": "棘皮動物通常以管足行動。"
            },
            {
              "id": "c3",
              "text": "🔍 依附肢、體節與多對步足判斷",
              "isCorrect": true,
              "feedback": "抓到重點了！多對步足和體節是節肢動物特徵。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 軟體動物",
              "isCorrect": false,
              "feedback": "軟體動物沒有這樣多對步足的體制。"
            },
            {
              "id": "B",
              "text": "(B) 棘皮動物",
              "isCorrect": false,
              "feedback": "棘皮動物通常以管足行動。"
            },
            {
              "id": "C",
              "text": "(C) 脊椎動物",
              "isCorrect": false,
              "feedback": "題述的多個體節和多對步足符合節肢動物。"
            },
            {
              "id": "D",
              "text": "(D) 節肢動物。",
              "isCorrect": true,
              "feedback": "多對步足和體節是節肢動物特徵。"
            }
          ],
          "coreNote": "體節與分節附肢找節肢",
          "explanation": "看到「附肢」、「體節」、「步足」，就是節肢動物門的特徵！"
        },
        {
          "id": "q12",
          "source": "101年基測",
          "image": "images/down_ch3/u5_q12.png",
          "stem": "如附圖，每個圓圈代表一類動物的所有特徵，圓圈重疊處代表不同類動物共同具有的特徵。下列何者最可能是圖中灰色陰影所代表的特徵？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 灰部在爬蟲圈且位於兩個重疊區以外",
              "isCorrect": true,
              "feedback": "抓到重點了！爬蟲類有脊椎骨，棘皮和節肢動物沒有。"
            },
            {
              "id": "c2",
              "text": "🔍 把三組共同具有的構造放進灰色區",
              "isCorrect": false,
              "feedback": "再核對題目指定的比較條件。爬蟲類有脊椎骨，棘皮和節肢動物沒有。"
            },
            {
              "id": "c3",
              "text": "🔍 以棘皮動物的管足當作爬蟲專有特徵",
              "isCorrect": false,
              "feedback": "回頭找圖文提供的分類線索。爬蟲類有脊椎骨，棘皮和節肢動物沒有。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 具有脊椎骨",
              "isCorrect": true,
              "feedback": "爬蟲類有脊椎骨，棘皮和節肢動物沒有。"
            },
            {
              "id": "B",
              "text": "(B) 具有細胞核",
              "isCorrect": false,
              "feedback": "三組都是真核動物，細胞都有細胞核。"
            },
            {
              "id": "C",
              "text": "(C) 身體有分節",
              "isCorrect": false,
              "feedback": "分節是節肢動物顯著的特性，並非僅爬蟲類有。"
            },
            {
              "id": "D",
              "text": "(D) 可利用管足運動。",
              "isCorrect": false,
              "feedback": "管足是棘皮動物特徵。"
            }
          ],
          "coreNote": "灰區爬蟲獨有脊椎骨",
          "explanation": "灰色陰影是「爬蟲類有、但棘皮動物和節肢動物都沒有」的特徵！爬蟲類是脊椎動物，棘皮和節肢都是無脊椎動物，所以選「具有脊椎骨」。"
        },
        {
          "id": "q13",
          "source": "100年基測",
          "image": "images/down_ch3/u5_q13.png",
          "stem": "下表為四種動物的代號、外形示意圖及名稱，依照現行動物界的分類原則，將其分成兩組，下列的分組何者正確？（註：烏賊屬於軟體動物）",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 一組為甲、丙、丁；另一組為乙",
              "isCorrect": false,
              "feedback": "丁海參應與乙海膽一組。"
            },
            {
              "id": "c2",
              "text": "🔍 以動物門分組，而非外觀是否細長",
              "isCorrect": true,
              "feedback": "抓到重點了！甲蝸牛、丙烏賊皆軟體；乙海膽、丁海參皆棘皮。"
            },
            {
              "id": "c3",
              "text": "🔍 一組為甲、乙；另一組為丙、丁",
              "isCorrect": false,
              "feedback": "甲蝸牛與乙海膽分屬軟體與棘皮。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 一組為甲、乙；另一組為丙、丁",
              "isCorrect": false,
              "feedback": "甲蝸牛與乙海膽分屬軟體與棘皮。"
            },
            {
              "id": "B",
              "text": "(B) 一組為甲、丙；另一組為乙、丁",
              "isCorrect": true,
              "feedback": "甲蝸牛、丙烏賊皆軟體；乙海膽、丁海參皆棘皮。"
            },
            {
              "id": "C",
              "text": "(C) 一組為甲、丙、丁；另一組為乙",
              "isCorrect": false,
              "feedback": "丁海參應與乙海膽一組。"
            },
            {
              "id": "D",
              "text": "(D) 一組為甲、乙、丙；另一組為丁",
              "isCorrect": false,
              "feedback": "甲丙與乙不同門，不能分在同一組。"
            }
          ],
          "coreNote": "蝸牛烏賊軟體海膽海參棘皮",
          "explanation": "甲（蝸牛）和丙（烏賊）都是「軟體動物門」；乙（海膽）和丁（海參）都是「棘皮動物門」，所以分成甲、丙一組，乙、丁另一組！"
        },
        {
          "id": "q14",
          "source": "104年會考",
          "image": null,
          "stem": "附表為海中四種動物的代號、名稱及特徵，若要以脊椎骨的有無作為分類依據，則下列哪一分類結果最合理？",
          "table": {
            "headers": [
              "代號",
              "名稱",
              "特徵"
            ],
            "rows": [
              [
                "甲",
                "海蛇",
                "具鱗片以肺呼吸"
              ],
              [
                "乙",
                "海鰻",
                "具鱗片以鰓呼吸"
              ],
              [
                "丙",
                "海兔",
                "身體柔軟不分節"
              ],
              [
                "丁",
                "海牛",
                "母體可分泌乳汁"
              ]
            ]
          },
          "clues": [
            {
              "id": "c1",
              "text": "🔍 一組為甲、乙；另一組為丙、丁",
              "isCorrect": false,
              "feedback": "丙海兔和丁海牛不在相同的脊椎類別。"
            },
            {
              "id": "c2",
              "text": "🔍 一組為甲、丁；另一組為乙、丙",
              "isCorrect": false,
              "feedback": "乙海鰻有脊椎，丙海兔沒有。"
            },
            {
              "id": "c3",
              "text": "🔍 海兔雖名為兔，分類要以實際特徵判讀",
              "isCorrect": true,
              "feedback": "抓到重點了！只有丙海兔是軟體動物，無脊椎骨。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 一組為甲、乙；另一組為丙、丁",
              "isCorrect": false,
              "feedback": "丙海兔和丁海牛不在相同的脊椎類別。"
            },
            {
              "id": "B",
              "text": "(B) 一組為甲、丁；另一組為乙、丙",
              "isCorrect": false,
              "feedback": "乙海鰻有脊椎，丙海兔沒有。"
            },
            {
              "id": "C",
              "text": "(C) 一組為乙；另一組為甲、丙、丁",
              "isCorrect": false,
              "feedback": "甲海蛇與丁海牛和乙海鰻同為脊椎動物。"
            },
            {
              "id": "D",
              "text": "(D) 一組為丙；另一組為甲、乙、丁",
              "isCorrect": true,
              "feedback": "只有丙海兔是軟體動物，無脊椎骨。"
            }
          ],
          "coreNote": "海兔無脊椎其餘三種有",
          "explanation": "甲海蛇（爬蟲類）、乙海鰻（魚類）、丁海牛（哺乳類）通通都有脊椎骨；只有丙海兔（身體柔軟不分節＝軟體動物）沒有脊椎骨，所以丙自己一組！"
        },
        {
          "id": "q15",
          "source": "99年基測",
          "image": "images/down_ch3/u5_q15.png",
          "stem": "附圖是某動物園的地圖，甲、乙、丙、丁為不同類別的展示館。小艾班上要到此動物園參觀，全班分成數組，小艾這組計畫依序觀察青蛙、蜥蜴、鴨嘴獸。下列何者是他們這組參觀展示館的順序？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 先判三種動物的類別，再對照展示館",
              "isCorrect": true,
              "feedback": "抓到重點了！青蛙到甲、蜥蜴到丁、鴨嘴獸到丙。"
            },
            {
              "id": "c2",
              "text": "🔍 甲丁乙",
              "isCorrect": false,
              "feedback": "鴨嘴獸屬哺乳類，最後應到丙。"
            },
            {
              "id": "c3",
              "text": "🔍 丁甲乙",
              "isCorrect": false,
              "feedback": "青蛙應先去甲兩生館。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 甲丁乙",
              "isCorrect": false,
              "feedback": "鴨嘴獸屬哺乳類，最後應到丙。"
            },
            {
              "id": "B",
              "text": "(B) 甲丁丙",
              "isCorrect": true,
              "feedback": "青蛙到甲、蜥蜴到丁、鴨嘴獸到丙。"
            },
            {
              "id": "C",
              "text": "(C) 丁甲乙",
              "isCorrect": false,
              "feedback": "青蛙應先去甲兩生館。"
            },
            {
              "id": "D",
              "text": "(D) 丁甲丙。",
              "isCorrect": false,
              "feedback": "前兩站倒置，青蛙先甲、蜥蜴再丁。"
            }
          ],
          "coreNote": "蛙兩生蜥爬蟲鴨嘴獸哺乳",
          "explanation": "青蛙是兩生類（甲）、蜥蜴是爬蟲類（丁）、鴨嘴獸雖然卵生但會哺乳，屬於哺乳類（丙），順序就是甲丁丙！"
        }
      ]
    },
    {
      "id": "down_ch3_u6",
      "title": "二、題組",
      "defaultRequiredCount": 4,
      "focusTitle": "📖 題組整合演練",
      "focusLines": [],
      "questions": [
        {
          "id": "q1",
          "groupTitle": "題組（一）偏側蛇蟲草菌與螞蟻",
          "subLabel": "題組(一) 第(1)題",
          "source": "107年會考",
          "image": "images/down_ch3/g1.png",
          "passage": "偏側蛇蟲草菌可感染特定種類的螞蟻，被感染的螞蟻會逐漸死去，而蟻屍的外殼將會保護偏側蛇蟲草菌的生長。在螞蟻死後，此菌將會繼續在螞蟻體內生長，並從蟻屍的某些部位長出菌絲，如附圖所示，待成熟後即釋放孢子，繼續感染附近的螞蟻。",
          "stem": "(1) 根據本文，推測下列何者最可能為偏側蛇蟲草菌與螞蟻間的關係？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 競爭空間",
              "isCorrect": false,
              "feedback": "題文指出真菌感染螞蟻，並非競爭同一空間。"
            },
            {
              "id": "c2",
              "text": "🔍 檢查雙方受到的影響是否互利",
              "isCorrect": true,
              "feedback": "抓到重點了！真菌利用螞蟻的資源，螞蟻受害，符合寄生。"
            },
            {
              "id": "c3",
              "text": "🔍 合作",
              "isCorrect": false,
              "feedback": "螞蟻受到傷害，沒有互利。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 寄生",
              "isCorrect": true,
              "feedback": "真菌利用螞蟻的資源，螞蟻受害，符合寄生。"
            },
            {
              "id": "B",
              "text": "(B) 合作",
              "isCorrect": false,
              "feedback": "螞蟻受到傷害，沒有互利。"
            },
            {
              "id": "C",
              "text": "(C) 競爭空間",
              "isCorrect": false,
              "feedback": "題文指出真菌感染螞蟻，並非競爭同一空間。"
            },
            {
              "id": "D",
              "text": "(D) 競爭食物。",
              "isCorrect": false,
              "feedback": "題意是真菌利用螞蟻，不是雙方競逐同一食物。"
            }
          ],
          "coreNote": "真菌獲利螞蟻受害是寄生",
          "explanation": "偏側蛇蟲草菌吸取螞蟻養分並使螞蟻死亡（一方獲利、一方受害），這就是典型的「寄生」關係。"
        },
        {
          "id": "q2",
          "groupTitle": "題組（一）偏側蛇蟲草菌與螞蟻",
          "subLabel": "題組(一) 第(2)題",
          "source": "107年會考",
          "image": "images/down_ch3/g1.png",
          "passage": "偏側蛇蟲草菌可感染特定種類的螞蟻，被感染的螞蟻會逐漸死去，而蟻屍的外殼將會保護偏側蛇蟲草菌的生長。在螞蟻死後，此菌將會繼續在螞蟻體內生長，並從蟻屍的某些部位長出菌絲，如附圖所示，待成熟後即釋放孢子，繼續感染附近的螞蟻。",
          "stem": "(2) 根據本文，推測偏側蛇蟲草菌與下列何者的親緣關係最接近？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 蕨類",
              "isCorrect": false,
              "feedback": "蕨類屬植物界。"
            },
            {
              "id": "c2",
              "text": "🔍 藍綠菌",
              "isCorrect": false,
              "feedback": "藍綠菌屬原核生物。"
            },
            {
              "id": "c3",
              "text": "🔍 找選項中同屬真菌界的生物",
              "isCorrect": true,
              "feedback": "抓到重點了！酵母菌和偏側蛇蟲草菌同屬真菌界。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 蕨類",
              "isCorrect": false,
              "feedback": "蕨類屬植物界。"
            },
            {
              "id": "B",
              "text": "(B) 藍綠菌",
              "isCorrect": false,
              "feedback": "藍綠菌屬原核生物。"
            },
            {
              "id": "C",
              "text": "(C) 酵母菌",
              "isCorrect": true,
              "feedback": "酵母菌和偏側蛇蟲草菌同屬真菌界。"
            },
            {
              "id": "D",
              "text": "(D) 節肢動物。",
              "isCorrect": false,
              "feedback": "節肢動物如螞蟻屬動物界。"
            }
          ],
          "coreNote": "長菌絲的真菌與酵母同界",
          "explanation": "題目說牠會「長出菌絲、釋放孢子」，這是真菌界（菌物界）的特徵！選項中酵母菌也是真菌界，親緣最近。"
        },
        {
          "id": "q3",
          "groupTitle": "題組（二）無根萍的分類與繁殖",
          "subLabel": "題組(二) 第(1)題",
          "source": "105年會考",
          "image": null,
          "passage": "請閱讀相關敘述後，回答下列問題：「無根萍」是原產於臺灣的浮水植物，個體極小，且無根、莖、葉之分，僅有類似葉的構造浮於水面。此外，植株內具有雄蕊及雌蕊，可開花結果繁殖後代，不過無根萍主要繁殖子代的方式，是利用植株一端所長出的小芽。當小芽成熟後，會離開母體而沉入水底，幾天之後再浮出水面長成新的個體。",
          "stem": "(1) 根據本文推論，無根萍是屬於下列哪一類植物？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 文中已明說有雄蕊雌蕊且結果",
              "isCorrect": true,
              "feedback": "抓到重點了！有花與果實符合被子植物。"
            },
            {
              "id": "c2",
              "text": "🔍 蘚苔植物",
              "isCorrect": false,
              "feedback": "蘚苔不開花、不形成果實。"
            },
            {
              "id": "c3",
              "text": "🔍 蕨類植物",
              "isCorrect": false,
              "feedback": "蕨類以孢子繁殖，沒有花果。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 蘚苔植物",
              "isCorrect": false,
              "feedback": "蘚苔不開花、不形成果實。"
            },
            {
              "id": "B",
              "text": "(B) 蕨類植物",
              "isCorrect": false,
              "feedback": "蕨類以孢子繁殖，沒有花果。"
            },
            {
              "id": "C",
              "text": "(C) 裸子植物",
              "isCorrect": false,
              "feedback": "裸子有種子，但沒有真正的花和果實。"
            },
            {
              "id": "D",
              "text": "(D) 被子植物。",
              "isCorrect": true,
              "feedback": "有花與果實符合被子植物。"
            }
          ],
          "coreNote": "能開花結果就是被子",
          "explanation": "文章提到無根萍「可開花結果」，會開花結果的植物就是被子植物！"
        },
        {
          "id": "q4",
          "groupTitle": "題組（二）無根萍的分類與繁殖",
          "subLabel": "題組(二) 第(2)題",
          "source": "105年會考",
          "image": null,
          "passage": "請閱讀相關敘述後，回答下列問題：「無根萍」是原產於臺灣的浮水植物，個體極小，且無根、莖、葉之分，僅有類似葉的構造浮於水面。此外，植株內具有雄蕊及雌蕊，可開花結果繁殖後代，不過無根萍主要繁殖子代的方式，是利用植株一端所長出的小芽。當小芽成熟後，會離開母體而沉入水底，幾天之後再浮出水面長成新的個體。",
          "stem": "(2) 有關無根萍的生殖構造或繁殖方式，下列敘述何者最合理？",
          "table": null,
          "clues": [
            {
              "id": "c1",
              "text": "🔍 一看到形成子代就先判為減數分裂",
              "isCorrect": false,
              "feedback": "回頭找圖文提供的分類線索。主要靠出芽繁殖，無突變時可保留親代遺傳特徵。"
            },
            {
              "id": "c2",
              "text": "🔍 找題文說的「主要」繁殖方式",
              "isCorrect": true,
              "feedback": "抓到重點了！主要靠出芽繁殖，無突變時可保留親代遺傳特徵。"
            },
            {
              "id": "c3",
              "text": "🔍 把「會開花」等同於「主要靠開花繁殖」",
              "isCorrect": false,
              "feedback": "再核對題目指定的比較條件。主要靠出芽繁殖，無突變時可保留親代遺傳特徵。"
            }
          ],
          "options": [
            {
              "id": "A",
              "text": "(A) 不會產生胚珠",
              "isCorrect": false,
              "feedback": "能開花結果的無根萍可形成胚珠。"
            },
            {
              "id": "B",
              "text": "(B) 不會產生生殖細胞",
              "isCorrect": false,
              "feedback": "可有性生殖，所以能形成生殖細胞。"
            },
            {
              "id": "C",
              "text": "(C) 主要的繁殖方式不會增加遺傳的變異",
              "isCorrect": true,
              "feedback": "主要靠出芽繁殖，無突變時可保留親代遺傳特徵。"
            },
            {
              "id": "D",
              "text": "(D) 主要的繁殖方式須經減數分裂的過程。",
              "isCorrect": false,
              "feedback": "出芽靠細胞分裂，不需減數分裂。"
            }
          ],
          "coreNote": "出芽無性繁殖變異少",
          "explanation": "題文中的「主要」指小芽離開母株後長成個體。這是無性生殖，無突變時後代多保有母株的遺傳組合。無根萍仍能有性生殖，因此會形成胚珠與生殖細胞。"
        }
      ]
    }
  ]
};
