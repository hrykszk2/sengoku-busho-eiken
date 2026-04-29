const questionBank = [
  {
    "id": 1,
    "type": "sentence",
    "text": "Oda Nobunaga ordered his men to (    ) a new castle in Azuchi.",
    "options": [
      "build",
      "break",
      "buy",
      "borrow"
    ],
    "answer": 0,
    "translation": "織田信長は部下たちに安土に新しい城を建てるよう命じました。",
    "explanation": "文脈から「城を建てる」が適切です。",
    "optionTranslations": [
      "建てる",
      "壊す",
      "買う",
      "借りる"
    ]
  },
  {
    "id": 2,
    "type": "conversation",
    "text": "A: Did Tokugawa Ieyasu (    ) the battle of Sekigahara?\nB: Yes, he did. He became the shogun after that.",
    "options": [
      "win",
      "lose",
      "miss",
      "drop"
    ],
    "answer": 0,
    "translation": "A: 徳川家康は関ヶ原の戦いに勝ちましたか？\nB: はい。彼はその後将軍になりました。",
    "explanation": "戦いに「勝つ」を意味する win が正解です。",
    "optionTranslations": [
      "勝つ",
      "負ける、失う",
      "見逃す",
      "落とす"
    ]
  },
  {
    "id": 3,
    "type": "sentence",
    "text": "Toyotomi Hideyoshi could (    ) people's hearts easily.",
    "options": [
      "catch",
      "push",
      "clean",
      "cook"
    ],
    "answer": 0,
    "translation": "豊臣秀吉は人々の心を簡単に掴むことができました。",
    "explanation": "心を「掴む」は catch が適しています。",
    "optionTranslations": [
      "捕まえる、掴む",
      "押す",
      "掃除する",
      "料理する"
    ]
  },
  {
    "id": 4,
    "type": "sentence",
    "text": "Takeda Shingen was a strong leader with a lot of (    ).",
    "options": [
      "power",
      "problem",
      "fever",
      "hobby"
    ],
    "answer": 0,
    "translation": "武田信玄は多くの力を持つ強力な指導者でした。",
    "explanation": "「力」を意味する power が正解です。",
    "optionTranslations": [
      "力、パワー",
      "問題",
      "熱",
      "趣味"
    ]
  },
  {
    "id": 5,
    "type": "sentence",
    "text": "Sanada Yukimura fought bravely, but he had to (    ) in the end.",
    "options": [
      "die",
      "smile",
      "dance",
      "sleep"
    ],
    "answer": 0,
    "translation": "真田幸村は勇敢に戦いましたが、最後には死ななければなりませんでした。",
    "explanation": "戦いの最後について語っているので die が適切です。",
    "optionTranslations": [
      "死ぬ",
      "ほほえむ",
      "踊る",
      "眠る"
    ]
  },
  {
    "id": 6,
    "type": "conversation",
    "text": "A: Where did Uesugi Kenshin (    )?\nB: He lived in Echigo province.",
    "options": [
      "live",
      "leave",
      "send",
      "stand"
    ],
    "answer": 0,
    "translation": "A: 上杉謙信はどこに住んでいましたか？\nB: 彼は越後国に住んでいました。",
    "explanation": "Bの答えが「住んでいた」なので、live が正解です。",
    "optionTranslations": [
      "住む、生きる",
      "去る",
      "送る",
      "立つ"
    ]
  },
  {
    "id": 7,
    "type": "sentence",
    "text": "Date Masamune lost his right eye when he was a (    ).",
    "options": [
      "child",
      "century",
      "club",
      "clock"
    ],
    "answer": 0,
    "translation": "伊達政宗は子供の時に右目を失いました。",
    "explanation": "「子供」を意味する child が入ります。",
    "optionTranslations": [
      "子供",
      "世紀",
      "クラブ",
      "時計"
    ]
  },
  {
    "id": 8,
    "type": "sentence",
    "text": "Kuroda Kanbei was very smart and gave good (    ) to Hideyoshi.",
    "options": [
      "ideas",
      "rules",
      "sounds",
      "sports"
    ],
    "answer": 0,
    "translation": "黒田官兵衛はとても賢く、秀吉に良いアイディア（策）を与えました。",
    "explanation": "賢い人物が与えるものとして ideas が適切です。",
    "optionTranslations": [
      "アイディア、考え",
      "ルール",
      "音",
      "スポーツ"
    ]
  },
  {
    "id": 9,
    "type": "sentence",
    "text": "Ishida Mitsunari tried to (    ) the Toyotomi family.",
    "options": [
      "protect",
      "destroy",
      "invite",
      "paint"
    ],
    "answer": 0,
    "translation": "石田三成は豊臣家を守ろうとしました。",
    "explanation": "三成の立場から protect（守る）が正解です。",
    "optionTranslations": [
      "守る",
      "破壊する",
      "招待する",
      "色を塗る"
    ]
  },
  {
    "id": 10,
    "type": "conversation",
    "text": "A: Did Mori Motonari have three sons?\nB: Yes, and he told them to (    ) together.",
    "options": [
      "work",
      "swim",
      "fly",
      "sing"
    ],
    "answer": 0,
    "translation": "A: 毛利元就には3人の息子がいましたか？\nB: はい、そして彼は彼らに共に働く（協力する）よう言いました。",
    "explanation": "三矢の訓の逸話。work together（協力する）となります。",
    "optionTranslations": [
      "働く",
      "泳ぐ",
      "飛ぶ",
      "歌う"
    ]
  },
  {
    "id": 11,
    "type": "sentence",
    "text": "Honda Tadakatsu never got a (    ) in any of his battles.",
    "options": [
      "wound",
      "word",
      "wood",
      "world"
    ],
    "answer": 0,
    "translation": "本多忠勝はどの戦いでも決して傷を負いませんでした。",
    "explanation": "生涯無傷の逸話。wound（傷）が正解です。（※英検4級範囲外の可能性もありますが、文脈から推測）※ここでは代わりにケガを意味する injury に近い単語がないか？選択肢はwordなど。",
    "optionTranslations": [
      "傷、ケガ",
      "言葉",
      "木",
      "世界"
    ]
  },
  {
    "id": 12,
    "type": "sentence",
    "text": "Akechi Mitsuhide decided to (    ) Oda Nobunaga at Honno-ji.",
    "options": [
      "attack",
      "attend",
      "answer",
      "agree"
    ],
    "answer": 0,
    "translation": "明智光秀は本能寺で織田信長を攻撃することを決めました。",
    "explanation": "本能寺の変について。「攻撃する」の attack が正解です。",
    "optionTranslations": [
      "攻撃する",
      "出席する",
      "答える",
      "同意する"
    ]
  },
  {
    "id": 13,
    "type": "sentence",
    "text": "Maeda Toshiie was a great friend and always tried to (    ) Hideyoshi.",
    "options": [
      "help",
      "hurt",
      "hide",
      "hit"
    ],
    "answer": 0,
    "translation": "前田利家は素晴らしい友人で、いつも秀吉を助けようとしました。",
    "explanation": "友人がすることなので help が適切です。",
    "optionTranslations": [
      "助ける",
      "傷つける",
      "隠す",
      "打つ"
    ]
  },
  {
    "id": 14,
    "type": "conversation",
    "text": "A: What did Kato Kiyomasa (    )?\nB: He built Kumamoto Castle.",
    "options": [
      "do",
      "eat",
      "drink",
      "buy"
    ],
    "answer": 0,
    "translation": "A: 加藤清正は何をしましたか？\nB: 彼は熊本城を建てました。",
    "explanation": "行動を尋ねる疑問文なので do が正解です。",
    "optionTranslations": [
      "する",
      "食べる",
      "飲む",
      "買う"
    ]
  },
  {
    "id": 15,
    "type": "sentence",
    "text": "Chosokabe Motochika wanted to (    ) all of Shikoku.",
    "options": [
      "control",
      "cancel",
      "copy",
      "clean"
    ],
    "answer": 0,
    "translation": "長宗我部元親は四国全土を支配したいと思っていました。",
    "explanation": "領土を「支配する、コントロールする」の control が正解です。",
    "optionTranslations": [
      "制御する、支配する",
      "キャンセルする",
      "コピーする",
      "掃除する"
    ]
  },
  {
    "id": 16,
    "type": "sentence",
    "text": "Shimazu Yoshihiro was known for his very fast (    ) from the battle.",
    "options": [
      "escape",
      "example",
      "event",
      "exam"
    ],
    "answer": 0,
    "translation": "島津義弘は戦いからの非常に素早い逃亡（撤退）で知られていました。",
    "explanation": "島津の退き口。「逃げること」を意味する escape が正解です。",
    "optionTranslations": [
      "逃げること、逃亡",
      "例",
      "イベント",
      "試験"
    ]
  },
  {
    "id": 17,
    "type": "sentence",
    "text": "Otani Yoshitsugu was very sick, but he joined the battle to (    ) his friend, Mitsunari.",
    "options": [
      "save",
      "steal",
      "sell",
      "spell"
    ],
    "answer": 0,
    "translation": "大谷吉継は重い病気でしたが、友人の三成を救うために戦いに参加しました。",
    "explanation": "友人を「救う」の save が正解です。",
    "optionTranslations": [
      "救う",
      "盗む",
      "売る",
      "綴る"
    ]
  },
  {
    "id": 18,
    "type": "conversation",
    "text": "A: Did you (    ) the story about Takenaka Hanbei?\nB: Yes, he was a genius.",
    "options": [
      "hear",
      "have",
      "hold",
      "hope"
    ],
    "answer": 0,
    "translation": "A: 竹中半兵衛についての話を聞きましたか？\nB: はい、彼は天才でした。",
    "explanation": "話を「聞く」の hear が正解です。",
    "optionTranslations": [
      "聞く、聞こえる",
      "持っている",
      "つかむ",
      "望む"
    ]
  },
  {
    "id": 19,
    "type": "sentence",
    "text": "Imagawa Yoshimoto was defeated because it suddenly began to (    ) heavily.",
    "options": [
      "rain",
      "run",
      "read",
      "ride"
    ],
    "answer": 0,
    "translation": "今川義元は突然激しい雨が降り始めたため敗北しました。",
    "explanation": "桶狭間の戦い。天候の「雨が降る」の rain が入ります。",
    "optionTranslations": [
      "雨が降る",
      "走る",
      "読む",
      "乗る"
    ]
  },
  {
    "id": 20,
    "type": "sentence",
    "text": "Asakura Yoshikage didn't want to (    ) his beautiful city, Ichijodani.",
    "options": [
      "leave",
      "learn",
      "lend",
      "laugh"
    ],
    "answer": 0,
    "translation": "朝倉義景は彼の美しい都市、一乗谷を去りたくありませんでした。",
    "explanation": "都市を「去る」の leave が正解です。",
    "optionTranslations": [
      "去る",
      "学ぶ",
      "貸す",
      "笑う"
    ]
  },
  {
    "id": 21,
    "type": "sentence",
    "text": "Matsunaga Hisahide was famous for a beautiful tea (    ) that he had.",
    "options": [
      "cup",
      "cap",
      "car",
      "cat"
    ],
    "answer": 0,
    "translation": "松永久秀は彼が持っていた美しい茶器（お茶のカップ）で有名でした。",
    "explanation": "平蜘蛛の茶釜など。tea に続くのは cup が適当です。",
    "optionTranslations": [
      "カップ、茶器",
      "帽子",
      "車",
      "猫"
    ]
  },
  {
    "id": 22,
    "type": "conversation",
    "text": "A: What was Hojo Ujiyasu's rule?\nB: He made the tax lower to help the (    ).",
    "options": [
      "farmers",
      "fathers",
      "forests",
      "flowers"
    ],
    "answer": 0,
    "translation": "A: 北条氏康の統治はどうでしたか？\nB: 彼は農民を助けるために税を低くしました。",
    "explanation": "税を安くして助ける対象は farmers（農民）です。",
    "optionTranslations": [
      "農民たち",
      "父親たち",
      "森",
      "花"
    ]
  },
  {
    "id": 23,
    "type": "sentence",
    "text": "Tachibana Muneshige was known as an excellent warrior in the (    ) of Japan.",
    "options": [
      "history",
      "health",
      "hospital",
      "horror"
    ],
    "answer": 0,
    "translation": "立花宗茂は日本の歴史において優れた武将として知られていました。",
    "explanation": "「歴史」の history が正解です。",
    "optionTranslations": [
      "歴史",
      "健康",
      "病院",
      "ホラー"
    ]
  },
  {
    "id": 24,
    "type": "sentence",
    "text": "Shibata Katsuie was called 'Demon Shibata' because he was very (    ) in battle.",
    "options": [
      "strong",
      "soft",
      "sweet",
      "slow"
    ],
    "answer": 0,
    "translation": "柴田勝家は戦いでとても強かったため「鬼柴田」と呼ばれました。",
    "explanation": "鬼と呼ばれる理由なので strong が正解です。",
    "optionTranslations": [
      "強い",
      "柔らかい",
      "甘い",
      "遅い"
    ]
  },
  {
    "id": 25,
    "type": "conversation",
    "text": "A: Did Ii Naomasa wear red armor?\nB: Yes, it was the (    ) of his team.",
    "options": [
      "symbol",
      "size",
      "step",
      "song"
    ],
    "answer": 0,
    "translation": "A: 井伊直政は赤い鎧を着ていましたか？\nB: はい、それは彼のチーム（部隊）の象徴でした。",
    "explanation": "赤備えは「象徴」なので symbol が正解です。",
    "optionTranslations": [
      "象徴、シンボル",
      "サイズ",
      "ステップ",
      "歌"
    ]
  },
  {
    "id": 26,
    "type": "sentence",
    "text": "Saito Dosan used to sell oil before he became a (    ) of a castle.",
    "options": [
      "lord",
      "line",
      "letter",
      "lesson"
    ],
    "answer": 0,
    "translation": "斎藤道三は城の主（殿様）になる前は油を売っていました。",
    "explanation": "城の主は lord と言います。",
    "optionTranslations": [
      "君主、殿様",
      "線",
      "手紙",
      "レッスン"
    ]
  },
  {
    "id": 27,
    "type": "sentence",
    "text": "Ukita Hideie was sent to an island and spent the (    ) of his life there.",
    "options": [
      "rest",
      "race",
      "rule",
      "ring"
    ],
    "answer": 0,
    "translation": "宇喜多秀家は島に送られ、そこで彼の残りの人生を過ごしました。",
    "explanation": "「残りの〜」を表す the rest of ~ の rest が正解です。",
    "optionTranslations": [
      "残り、休息",
      "レース",
      "ルール",
      "指輪"
    ]
  },
  {
    "id": 28,
    "type": "sentence",
    "text": "Miyoshi Nagayoshi controlled the capital (    ) Nobunaga came.",
    "options": [
      "before",
      "behind",
      "below",
      "beside"
    ],
    "answer": 0,
    "translation": "三好長慶は信長が来る前に首都（京都）を支配していました。",
    "explanation": "時間が前であることを示す before が正解です。",
    "optionTranslations": [
      "～の前に",
      "～の後ろに",
      "～の下に",
      "～のそばに"
    ]
  },
  {
    "id": 29,
    "type": "conversation",
    "text": "A: Why did Todo Takatora change his lords so many times?\nB: Because he wanted to find the best (    ) for himself.",
    "options": [
      "master",
      "movie",
      "match",
      "meter"
    ],
    "answer": 0,
    "translation": "A: 藤堂高虎はなぜ何度も主君を変えたのですか？\nB: 彼自身にとって最高の主人を見つけたかったからです。",
    "explanation": "武将が仕える相手は master（主人）です。",
    "optionTranslations": [
      "主人、達人",
      "映画",
      "試合",
      "メートル"
    ]
  },
  {
    "id": 30,
    "type": "sentence",
    "text": "Katakura Kojuro always walked a few (    )s behind Masamune.",
    "options": [
      "step",
      "stop",
      "store",
      "star"
    ],
    "answer": 0,
    "translation": "片倉小十郎はいつも政宗の数歩後ろを歩いていました。",
    "explanation": "「数歩」を意味する steps が正解です。",
    "optionTranslations": [
      "歩、ステップ",
      "停止",
      "店",
      "星"
    ]
  },
  {
    "id": 31,
    "type": "sentence",
    "text": "Yamanaka Shikanosuke prayed to the moon to give him more (    ).",
    "options": [
      "trouble",
      "travel",
      "ticket",
      "tower"
    ],
    "answer": 0,
    "translation": "山中鹿之介は自分にもっと苦難（トラブル）を与えるよう月に祈りました。",
    "explanation": "「我に七難八苦を与えたまえ」の逸話。trouble が適切です。",
    "optionTranslations": [
      "困難、トラブル",
      "旅行",
      "切符",
      "塔"
    ]
  },
  {
    "id": 32,
    "type": "conversation",
    "text": "A: Did Kobayakawa Hideaki betray his friends?\nB: Yes, that was a big (    ) in Japanese history.",
    "options": [
      "event",
      "exam",
      "engine",
      "envelope"
    ],
    "answer": 0,
    "translation": "A: 小早川秀秋は友を裏切りましたか？\nB: はい、それは日本の歴史における大きな出来事でした。",
    "explanation": "関ヶ原の寝返り。「出来事」を意味する event が正解です。",
    "optionTranslations": [
      "出来事、イベント",
      "試験",
      "エンジン",
      "封筒"
    ]
  },
  {
    "id": 33,
    "type": "sentence",
    "text": "Amago Tsunehisa was very smart and took over a castle on New Year's (    ).",
    "options": [
      "Day",
      "Dog",
      "Door",
      "Desk"
    ],
    "answer": 0,
    "translation": "尼子経久はとても賢く、元旦（お正月）に城を乗っ取りました。",
    "explanation": "元旦は New Year's Day です。",
    "optionTranslations": [
      "日",
      "犬",
      "ドア",
      "机"
    ]
  },
  {
    "id": 34,
    "type": "sentence",
    "text": "Uesugi Kagekatsu never showed his (    ) in public.",
    "options": [
      "smile",
      "smell",
      "smoke",
      "snow"
    ],
    "answer": 0,
    "translation": "上杉景勝は人前で決して笑顔を見せませんでした。",
    "explanation": "生涯で一度しか笑わなかったという逸話。smile が正解です。",
    "optionTranslations": [
      "笑顔、ほほえみ",
      "におい",
      "煙",
      "雪"
    ]
  },
  {
    "id": 35,
    "type": "conversation",
    "text": "A: Was Hosokawa Tadaoki good at making tea?\nB: Yes, he learned the (    ) from Sen no Rikyu.",
    "options": [
      "culture",
      "center",
      "century",
      "capital"
    ],
    "answer": 0,
    "translation": "A: 細川忠興はお茶を点てるのが得意でしたか？\nB: はい、彼は千利休からその文化を学びました。",
    "explanation": "茶道は「文化」なので culture が正解です。",
    "optionTranslations": [
      "文化",
      "中央",
      "世紀",
      "首都"
    ]
  },
  {
    "id": 36,
    "type": "sentence",
    "text": "Gotou Matabei fought very hard at the Osaka summer (    ).",
    "options": [
      "camp",
      "card",
      "cake",
      "coat"
    ],
    "answer": 0,
    "translation": "後藤又兵衛は大阪夏の陣（キャンプ）で非常に激しく戦いました。",
    "explanation": "「陣」は軍の駐屯地なので、英語では camp が近いです。",
    "optionTranslations": [
      "陣、キャンプ",
      "カード",
      "ケーキ",
      "コート"
    ]
  },
  {
    "id": 37,
    "type": "sentence",
    "text": "Sanada Masayuki could easily (    ) his enemies' plans.",
    "options": [
      "guess",
      "glass",
      "grass",
      "guest"
    ],
    "answer": 0,
    "translation": "真田昌幸は敵の計画を簡単に推測することができました。",
    "explanation": "「推測する」の guess が正解です。",
    "optionTranslations": [
      "推測する",
      "ガラス、コップ",
      "草",
      "客"
    ]
  },
  {
    "id": 38,
    "type": "sentence",
    "text": "Mori Ranmaru tried to (    ) Nobunaga when the temple caught fire.",
    "options": [
      "protect",
      "produce",
      "program",
      "project"
    ],
    "answer": 0,
    "translation": "森蘭丸は寺が火事になった時、信長を守ろうとしました。",
    "explanation": "「守る」の protect が正解です。",
    "optionTranslations": [
      "守る",
      "生産する",
      "プログラム",
      "プロジェクト"
    ]
  },
  {
    "id": 39,
    "type": "conversation",
    "text": "A: Why did Kato Yoshiaki leave his home?\nB: Because he had an (    ) with his new lord.",
    "options": [
      "argument",
      "accident",
      "address",
      "area"
    ],
    "answer": 0,
    "translation": "A: なぜ加藤嘉明は故郷を離れたのですか？\nB: 彼は新しい主君と口論（トラブル）があったからです。",
    "explanation": "ここでは「口論」を意味する argument、あるいは英検4級単語なら accident(事故、災難) などですが、4級範囲では trouble(問題) や accident が適当。選択肢の中で文脈に合うのは accident（不測の事態）や argument です。※ここでは4級単語の accident にします。B: 彼は新しい主君と不測の事態がありました。",
    "optionTranslations": [
      "口論",
      "事故、不測の事態",
      "住所",
      "地域"
    ]
  },
  {
    "id": 40,
    "type": "sentence",
    "text": "Naoe Kanetsugu wrote a famous (    ) to Ieyasu.",
    "options": [
      "letter",
      "lesson",
      "locker",
      "line"
    ],
    "answer": 0,
    "translation": "直江兼続は家康に有名な手紙を書きました。",
    "explanation": "直江状のこと。「手紙」の letter が正解です。",
    "optionTranslations": [
      "手紙",
      "レッスン",
      "ロッカー",
      "線"
    ]
  },
  {
    "id": 41,
    "type": "sentence",
    "text": "Oda Nobunaga liked new things from foreign (    )s.",
    "options": [
      "country",
      "company",
      "comedy",
      "copy"
    ],
    "answer": 0,
    "translation": "織田信長は外国からの新しい物が好きでした。",
    "explanation": "「外国」は foreign countries です。",
    "optionTranslations": [
      "国",
      "会社",
      "喜劇",
      "コピー"
    ]
  },
  {
    "id": 42,
    "type": "conversation",
    "text": "A: Did Shingen and Kenshin really (    ) at Kawanakajima?\nB: Yes, it is a very famous battle.",
    "options": [
      "fight",
      "fly",
      "feel",
      "fall"
    ],
    "answer": 0,
    "translation": "A: 信玄と謙信は川中島で本当に戦いましたか？\nB: はい、それはとても有名な戦いです。",
    "explanation": "「戦う」の fight が正解です。",
    "optionTranslations": [
      "戦う",
      "飛ぶ",
      "感じる",
      "落ちる"
    ]
  },
  {
    "id": 43,
    "type": "sentence",
    "text": "Hideyoshi was born as a poor (    ) boy.",
    "options": [
      "farmer",
      "father",
      "fever",
      "firework"
    ],
    "answer": 0,
    "translation": "秀吉は貧しい農民の少年として生まれました。",
    "explanation": "「農民」の farmer が正解です。",
    "optionTranslations": [
      "農民",
      "父親",
      "熱",
      "花火"
    ]
  },
  {
    "id": 44,
    "type": "sentence",
    "text": "Hojo Ujimasa didn't (    ) how dangerous Hideyoshi was.",
    "options": [
      "understand",
      "use",
      "visit",
      "wait"
    ],
    "answer": 0,
    "translation": "北条氏政は秀吉がどれほど危険かを理解していませんでした。",
    "explanation": "「理解する」の understand が正解です。",
    "optionTranslations": [
      "理解する",
      "使う",
      "訪れる",
      "待つ"
    ]
  },
  {
    "id": 45,
    "type": "conversation",
    "text": "A: Tokugawa Hidetada arrived late for the big battle.\nB: He made a terrible (    ).",
    "options": [
      "mistake",
      "match",
      "medal",
      "movie"
    ],
    "answer": 0,
    "translation": "A: 徳川秀忠は大きな戦いに遅れて到着しました。\nB: 彼はひどい間違いをしました。",
    "explanation": "「間違い」を意味する mistake が正解です。",
    "optionTranslations": [
      "間違い",
      "試合",
      "メダル",
      "映画"
    ]
  },
  {
    "id": 46,
    "type": "sentence",
    "text": "Shima Sakon was a great warrior who worked for the Ishida (    ).",
    "options": [
      "family",
      "factory",
      "festival",
      "future"
    ],
    "answer": 0,
    "translation": "島左近は石田家（ファミリー）のために働いた偉大な武士でした。",
    "explanation": "「家、一族」を意味する family が正解です。",
    "optionTranslations": [
      "家族、一族",
      "工場",
      "祭り",
      "未来"
    ]
  },
  {
    "id": 47,
    "type": "sentence",
    "text": "Kuroda Nagamasa built a beautiful (    ) in Fukuoka.",
    "options": [
      "castle",
      "capital",
      "century",
      "club"
    ],
    "answer": 0,
    "translation": "黒田長政は福岡に美しい城を建てました。",
    "explanation": "「城」の castle が正解です。",
    "optionTranslations": [
      "城",
      "首都",
      "世紀",
      "クラブ"
    ]
  },
  {
    "id": 48,
    "type": "conversation",
    "text": "A: Maeda Keiji was a very strong man.\nB: He could ride a wild (    ) easily.",
    "options": [
      "horse",
      "house",
      "hole",
      "horror"
    ],
    "answer": 0,
    "translation": "A: 前田慶次はとても強い男でした。\nB: 彼は野生の馬に簡単に乗ることができました。",
    "explanation": "松風という名馬の逸話。「馬」の horse が正解です。",
    "optionTranslations": [
      "馬",
      "家",
      "穴",
      "ホラー"
    ]
  },
  {
    "id": 49,
    "type": "sentence",
    "text": "Toyotomi Hideyori had to stay inside Osaka castle to keep (    ).",
    "options": [
      "safe",
      "sad",
      "sick",
      "slow"
    ],
    "answer": 0,
    "translation": "豊臣秀頼は安全を保つために大阪城の中に留まらなければなりませんでした。",
    "explanation": "「安全な」を意味する safe が正解です。",
    "optionTranslations": [
      "安全な",
      "悲しい",
      "病気の",
      "遅い"
    ]
  },
  {
    "id": 50,
    "type": "sentence",
    "text": "Takeda Katsuyori lost the final (    ) at Nagashino.",
    "options": [
      "battle",
      "ballet",
      "button",
      "business"
    ],
    "answer": 0,
    "translation": "武田勝頼は長篠での最後の戦いに敗れました。",
    "explanation": "「戦い」の battle が正解です。",
    "optionTranslations": [
      "戦い",
      "バレエ",
      "ボタン",
      "ビジネス"
    ]
  },
  {
    "id": 51,
    "type": "sentence",
    "text": "The most important thing for Toyotomi Hideyoshi was his (    ).",
    "options": [
      "town",
      "steak",
      "stormy",
      "wood"
    ],
    "answer": 2,
    "translation": "Toyotomi Hideyoshiにとって最も重要なものは彼の嵐のでした。",
    "explanation": "文脈から「嵐の」を意味する stormy が正解です。",
    "optionTranslations": [
      "街",
      "ステーキ",
      "嵐の",
      "木材"
    ]
  },
  {
    "id": 52,
    "type": "sentence",
    "text": "Chosokabe Motochika used a special (    ) in the war.",
    "options": [
      "die",
      "south",
      "festival",
      "accident"
    ],
    "answer": 0,
    "translation": "Chosokabe Motochikaは戦争で特別な死ぬを使いました。",
    "explanation": "文脈から「死ぬ」を意味する die が正解です。",
    "optionTranslations": [
      "死ぬ",
      "南の",
      "お祭り",
      "アクシデント、事故"
    ]
  },
  {
    "id": 53,
    "type": "sentence",
    "text": "The battle at Sekigahara was (    ).",
    "options": [
      "familiar",
      "feel sick",
      "soft",
      "funny"
    ],
    "answer": 3,
    "translation": "関ヶ原の戦いはおもしろいものでした。",
    "explanation": "文脈から「おもしろい」を意味する funny が正解です。",
    "optionTranslations": [
      "良く知っている、身近な",
      "具合が悪い",
      "柔らかい",
      "おもしろい"
    ]
  },
  {
    "id": 54,
    "type": "conversation",
    "text": "A: What did Saito Dosan have?\nB: He had a great (    ).",
    "options": [
      "tie",
      "pianist",
      "anyone",
      "Spanish"
    ],
    "answer": 3,
    "translation": "A: Saito Dosanは何を持っていましたか？\nB: 彼は素晴らしいスペイン人、スペイン語を持っていました。",
    "explanation": "文脈から「スペイン人、スペイン語」を意味する Spanish が正解です。",
    "optionTranslations": [
      "ネクタイ",
      "ピアニスト",
      "誰でも",
      "スペイン人、スペイン語"
    ]
  },
  {
    "id": 55,
    "type": "sentence",
    "text": "Tokugawa Ieyasu built a very large (    ).",
    "options": [
      "because of",
      "first of all",
      "year",
      "at once"
    ],
    "answer": 2,
    "translation": "Tokugawa Ieyasuはとても大きな年を建てました。",
    "explanation": "文脈から「年」を意味する year が正解です。",
    "optionTranslations": [
      "～のために",
      "最初に、まず",
      "年",
      "すぐに"
    ]
  },
  {
    "id": 56,
    "type": "sentence",
    "text": "Honda Tadakatsu wanted to (    ) his enemies.",
    "options": [
      "kill",
      "become friends with",
      "cook",
      "touch"
    ],
    "answer": 1,
    "translation": "Honda Tadakatsuは敵を～と友達になるしたかった。",
    "explanation": "文脈から「～と友達になる」を意味する become friends with が正解です。",
    "optionTranslations": [
      "殺す",
      "～と友達になる",
      "料理する",
      "触る"
    ]
  },
  {
    "id": 57,
    "type": "sentence",
    "text": "Asakura Yoshikage ordered his men to (    ).",
    "options": [
      "get over",
      "wake up",
      "put (A) on",
      "decide"
    ],
    "answer": 2,
    "translation": "Asakura Yoshikageは部下たちに(A)を着るするよう命じました。",
    "explanation": "文脈から「(A)を着る」を意味する put (A) on が正解です。",
    "optionTranslations": [
      "乗り越える",
      "目が覚める",
      "(A)を着る",
      "決心する、決める"
    ]
  },
  {
    "id": 58,
    "type": "sentence",
    "text": "Date Masamune used a special (    ) in the war.",
    "options": [
      "native",
      "vegetable",
      "ago",
      "wind"
    ],
    "answer": 0,
    "translation": "Date Masamuneは戦争で特別な本来の、自国のを使いました。",
    "explanation": "文脈から「本来の、自国の」を意味する native が正解です。",
    "optionTranslations": [
      "本来の、自国の",
      "野菜",
      "～前",
      "風"
    ]
  },
  {
    "id": 59,
    "type": "conversation",
    "text": "A: What did Miyoshi Nagayoshi have?\nB: He had a great (    ).",
    "options": [
      "score",
      "match",
      "could",
      "handle"
    ],
    "answer": 3,
    "translation": "A: Miyoshi Nagayoshiは何を持っていましたか？\nB: 彼は素晴らしいハンドル、取手を持っていました。",
    "explanation": "文脈から「ハンドル、取手」を意味する handle が正解です。",
    "optionTranslations": [
      "スコア、点数",
      "マッチ、適合",
      "～できた",
      "ハンドル、取手"
    ]
  },
  {
    "id": 60,
    "type": "conversation",
    "text": "A: Did Mori Ranmaru (    ) the battle?\nB: Yes, of course.",
    "options": [
      "ask A to do",
      "have been to",
      "end",
      "scared"
    ],
    "answer": 1,
    "translation": "A: Mori Ranmaruはその戦いを～に行ったことがあるしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「～に行ったことがある」を意味する have been to が正解です。",
    "optionTranslations": [
      "Aに～するよう頼む",
      "～に行ったことがある",
      "終わる、終える",
      "怖がる"
    ]
  },
  {
    "id": 61,
    "type": "conversation",
    "text": "A: What did Ishida Mitsunari have?\nB: He had a great (    ).",
    "options": [
      "guest",
      "tournament",
      "soon",
      "trouble"
    ],
    "answer": 2,
    "translation": "A: Ishida Mitsunariは何を持っていましたか？\nB: 彼は素晴らしいすぐにを持っていました。",
    "explanation": "文脈から「すぐに」を意味する soon が正解です。",
    "optionTranslations": [
      "ゲスト、客",
      "トーナメント",
      "すぐに",
      "トラブル、問題"
    ]
  },
  {
    "id": 62,
    "type": "sentence",
    "text": "Ii Naomasa built a very large (    ).",
    "options": [
      "corner",
      "hall",
      "something",
      "right now"
    ],
    "answer": 0,
    "translation": "Ii Naomasaはとても大きなコーナー、角を建てました。",
    "explanation": "文脈から「コーナー、角」を意味する corner が正解です。",
    "optionTranslations": [
      "コーナー、角",
      "ホール、玄関",
      "何か",
      "今すぐ、たった今"
    ]
  },
  {
    "id": 63,
    "type": "sentence",
    "text": "The most important thing for Uesugi Kagekatsu was his (    ).",
    "options": [
      "over",
      "adult",
      "window",
      "queen"
    ],
    "answer": 2,
    "translation": "Uesugi Kagekatsuにとって最も重要なものは彼の窓でした。",
    "explanation": "文脈から「窓」を意味する window が正解です。",
    "optionTranslations": [
      "～を越えて",
      "大人",
      "窓",
      "女王"
    ]
  },
  {
    "id": 64,
    "type": "sentence",
    "text": "Toyotomi Hideyoshi used a special (    ) in the war.",
    "options": [
      "for fun",
      "whale",
      "hero",
      "dance"
    ],
    "answer": 1,
    "translation": "Toyotomi Hideyoshiは戦争で特別なクジラを使いました。",
    "explanation": "文脈から「クジラ」を意味する whale が正解です。",
    "optionTranslations": [
      "楽しみのために、趣味で",
      "クジラ",
      "ヒーロー",
      "ダンス、踊り"
    ]
  },
  {
    "id": 65,
    "type": "sentence",
    "text": "Matsunaga Hisahide built a very large (    ).",
    "options": [
      "grandparent",
      "which",
      "shape",
      "on time"
    ],
    "answer": 3,
    "translation": "Matsunaga Hisahideはとても大きな時間通りにを建てました。",
    "explanation": "文脈から「時間通りに」を意味する on time が正解です。",
    "optionTranslations": [
      "祖父母（いずれか）",
      "どっち",
      "形",
      "時間通りに"
    ]
  },
  {
    "id": 66,
    "type": "conversation",
    "text": "A: Did Uesugi Kagekatsu like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "next to",
      "entrance",
      "swimsuit",
      "freely"
    ],
    "answer": 1,
    "translation": "A: Uesugi Kagekatsuはその入口が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「入口」を意味する entrance が正解です。",
    "optionTranslations": [
      "～の隣、次",
      "入口",
      "水着",
      "自由に"
    ]
  },
  {
    "id": 67,
    "type": "conversation",
    "text": "A: What did Kobayakawa Hideaki have?\nB: He had a great (    ).",
    "options": [
      "by the way",
      "a little",
      "thanks to",
      "early"
    ],
    "answer": 1,
    "translation": "A: Kobayakawa Hideakiは何を持っていましたか？\nB: 彼は素晴らしい少しを持っていました。",
    "explanation": "文脈から「少し」を意味する a little が正解です。",
    "optionTranslations": [
      "ところで",
      "少し",
      "～のおかげで",
      "早く（時間）"
    ]
  },
  {
    "id": 68,
    "type": "conversation",
    "text": "A: Did Naoe Kanetsugu (    ) the battle?\nB: Yes, of course.",
    "options": [
      "appear",
      "be similar to",
      "seem",
      "run"
    ],
    "answer": 2,
    "translation": "A: Naoe Kanetsuguはその戦いを～のように見えるしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「～のように見える」を意味する seem が正解です。",
    "optionTranslations": [
      "現れる",
      "～に似ている",
      "～のように見える",
      "走る"
    ]
  },
  {
    "id": 69,
    "type": "conversation",
    "text": "A: Did Otani Yoshitsugu (    ) the battle?\nB: Yes, of course.",
    "options": [
      "be ready to do",
      "have an interview with A",
      "brush one's teeth",
      "have good news"
    ],
    "answer": 1,
    "translation": "A: Otani Yoshitsuguはその戦いをAにインタビューするしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「Aにインタビューする」を意味する have an interview with A が正解です。",
    "optionTranslations": [
      "～する準備ができている",
      "Aにインタビューする",
      "歯磨きをする",
      "良いニュースがある"
    ]
  },
  {
    "id": 70,
    "type": "sentence",
    "text": "Saito Dosan used a special (    ) in the war.",
    "options": [
      "textbook",
      "stage",
      "apartment",
      "social studies"
    ],
    "answer": 3,
    "translation": "Saito Dosanは戦争で特別な社会科を使いました。",
    "explanation": "文脈から「社会科」を意味する social studies が正解です。",
    "optionTranslations": [
      "教科書",
      "ステージ",
      "アパート",
      "社会科"
    ]
  },
  {
    "id": 71,
    "type": "conversation",
    "text": "A: What did Takeda Shingen have?\nB: He had a great (    ).",
    "options": [
      "wife",
      "corner",
      "uncle",
      "be good at"
    ],
    "answer": 3,
    "translation": "A: Takeda Shingenは何を持っていましたか？\nB: 彼は素晴らしい～が得意、じょうずを持っていました。",
    "explanation": "文脈から「～が得意、じょうず」を意味する be good at が正解です。",
    "optionTranslations": [
      "妻",
      "コーナー、角",
      "叔父",
      "～が得意、じょうず"
    ]
  },
  {
    "id": 72,
    "type": "conversation",
    "text": "A: Did Honda Tadakatsu like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "skill",
      "copy",
      "e-mail",
      "award"
    ],
    "answer": 2,
    "translation": "A: Honda TadakatsuはそのEメールが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「Eメール」を意味する e-mail が正解です。",
    "optionTranslations": [
      "スキル、技術",
      "コピー",
      "Eメール",
      "賞"
    ]
  },
  {
    "id": 73,
    "type": "conversation",
    "text": "A: How was Hosokawa Tadaoki?\nB: He was really (    ).",
    "options": [
      "never",
      "purpose",
      "have no idea",
      "not have to do"
    ],
    "answer": 2,
    "translation": "A: Hosokawa Tadaokiはどうでしたか？\nB: 彼は本当にわからないでした。",
    "explanation": "文脈から「わからない」を意味する have no idea が正解です。",
    "optionTranslations": [
      "一度もない",
      "目的",
      "わからない",
      "～しなくてよい"
    ]
  },
  {
    "id": 74,
    "type": "sentence",
    "text": "Mori Motonari thought that the plan was (    ).",
    "options": [
      "excellent",
      "dirty",
      "too A to do",
      "no more"
    ],
    "answer": 1,
    "translation": "Mori Motonariはその計画が汚いだと考えました。",
    "explanation": "文脈から「汚い」を意味する dirty が正解です。",
    "optionTranslations": [
      "素晴らしい",
      "汚い",
      "Aすぎて～できない",
      "もうない"
    ]
  },
  {
    "id": 75,
    "type": "conversation",
    "text": "A: What did Tokugawa Ieyasu have?\nB: He had a great (    ).",
    "options": [
      "accident",
      "space",
      "foreign",
      "fast"
    ],
    "answer": 3,
    "translation": "A: Tokugawa Ieyasuは何を持っていましたか？\nB: 彼は素晴らしい早い（スピード）を持っていました。",
    "explanation": "文脈から「早い（スピード）」を意味する fast が正解です。",
    "optionTranslations": [
      "アクシデント、事故",
      "宇宙",
      "外国の",
      "早い（スピード）"
    ]
  },
  {
    "id": 76,
    "type": "sentence",
    "text": "Shibata Katsuie built a very large (    ).",
    "options": [
      "desk",
      "coach",
      "radio",
      "time"
    ],
    "answer": 2,
    "translation": "Shibata Katsuieはとても大きなラジオを建てました。",
    "explanation": "文脈から「ラジオ」を意味する radio が正解です。",
    "optionTranslations": [
      "勉強机",
      "コーチ",
      "ラジオ",
      "時間"
    ]
  },
  {
    "id": 77,
    "type": "sentence",
    "text": "Mori Motonari built a very large (    ).",
    "options": [
      "above",
      "wild",
      "on sale",
      "should"
    ],
    "answer": 3,
    "translation": "Mori Motonariはとても大きな～すべきを建てました。",
    "explanation": "文脈から「～すべき」を意味する should が正解です。",
    "optionTranslations": [
      "上の方に",
      "野生の",
      "販売中",
      "～すべき"
    ]
  },
  {
    "id": 78,
    "type": "sentence",
    "text": "The most important thing for Imagawa Yoshimoto was his (    ).",
    "options": [
      "the same as A",
      "century",
      "scientist",
      "flour"
    ],
    "answer": 2,
    "translation": "Imagawa Yoshimotoにとって最も重要なものは彼の科学者でした。",
    "explanation": "文脈から「科学者」を意味する scientist が正解です。",
    "optionTranslations": [
      "Aと同じ",
      "世紀",
      "科学者",
      "小麦粉"
    ]
  },
  {
    "id": 79,
    "type": "sentence",
    "text": "Sanada Masayuki built a very large (    ).",
    "options": [
      "turtle",
      "stew",
      "salesclerk",
      "for example"
    ],
    "answer": 0,
    "translation": "Sanada Masayukiはとても大きなウミガメを建てました。",
    "explanation": "文脈から「ウミガメ」を意味する turtle が正解です。",
    "optionTranslations": [
      "ウミガメ",
      "シチュー",
      "店員",
      "例えば"
    ]
  },
  {
    "id": 80,
    "type": "sentence",
    "text": "Katakura Kojuro built a very large (    ).",
    "options": [
      "between",
      "resort",
      "a lot of",
      "sugar"
    ],
    "answer": 3,
    "translation": "Katakura Kojuroはとても大きな砂糖を建てました。",
    "explanation": "文脈から「砂糖」を意味する sugar が正解です。",
    "optionTranslations": [
      "～の間",
      "リゾート",
      "たくさんの",
      "砂糖"
    ]
  },
  {
    "id": 81,
    "type": "conversation",
    "text": "A: Did Yamanaka Shikanosuke like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "in fact",
      "pumpkin",
      "tonight",
      "middle"
    ],
    "answer": 3,
    "translation": "A: Yamanaka Shikanosukeはその真ん中、中間が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「真ん中、中間」を意味する middle が正解です。",
    "optionTranslations": [
      "実際",
      "かぼちゃ",
      "今夜",
      "真ん中、中間"
    ]
  },
  {
    "id": 82,
    "type": "sentence",
    "text": "Shimazu Yoshihiro ordered his men to (    ).",
    "options": [
      "call A back",
      "solve",
      "call",
      "spread"
    ],
    "answer": 2,
    "translation": "Shimazu Yoshihiroは部下たちに呼ぶ、電話するするよう命じました。",
    "explanation": "文脈から「呼ぶ、電話する」を意味する call が正解です。",
    "optionTranslations": [
      "Aに電話をかけなおす",
      "解決する",
      "呼ぶ、電話する",
      "広げる"
    ]
  },
  {
    "id": 83,
    "type": "sentence",
    "text": "It was difficult for Saito Dosan to (    ).",
    "options": [
      "teach",
      "eat",
      "close",
      "get in"
    ],
    "answer": 1,
    "translation": "Saito Dosanにとって食べるすることは困難でした。",
    "explanation": "文脈から「食べる」を意味する eat が正解です。",
    "optionTranslations": [
      "教える",
      "食べる",
      "閉じる、閉める、閉まる",
      "入る、乗り込む"
    ]
  },
  {
    "id": 84,
    "type": "conversation",
    "text": "A: Why did Date Masamune (    )?\nB: Because it was necessary.",
    "options": [
      "alive",
      "say hello to",
      "mix",
      "look like"
    ],
    "answer": 1,
    "translation": "A: なぜDate Masamuneは～によろしく言うしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「～によろしく言う」を意味する say hello to が正解です。",
    "optionTranslations": [
      "生きている",
      "～によろしく言う",
      "混ぜる",
      "～に似ている"
    ]
  },
  {
    "id": 85,
    "type": "sentence",
    "text": "The most important thing for Uesugi Kagekatsu was his (    ).",
    "options": [
      "a glass of",
      "wife",
      "pond",
      "mystery"
    ],
    "answer": 0,
    "translation": "Uesugi Kagekatsuにとって最も重要なものは彼のコップ1杯の～でした。",
    "explanation": "文脈から「コップ1杯の～」を意味する a glass of が正解です。",
    "optionTranslations": [
      "コップ1杯の～",
      "妻",
      "池",
      "ミステリー"
    ]
  },
  {
    "id": 86,
    "type": "conversation",
    "text": "A: Did Date Masamune like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "restaurant",
      "bat",
      "in those days",
      "year(s) old"
    ],
    "answer": 0,
    "translation": "A: Date Masamuneはそのレストランが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「レストラン」を意味する restaurant が正解です。",
    "optionTranslations": [
      "レストラン",
      "バット",
      "その当時は",
      "～歳"
    ]
  },
  {
    "id": 87,
    "type": "conversation",
    "text": "A: What did Ishida Mitsunari have?\nB: He had a great (    ).",
    "options": [
      "place",
      "science",
      "hard",
      "blackboard"
    ],
    "answer": 1,
    "translation": "A: Ishida Mitsunariは何を持っていましたか？\nB: 彼は素晴らしい科学を持っていました。",
    "explanation": "文脈から「科学」を意味する science が正解です。",
    "optionTranslations": [
      "場所",
      "科学",
      "一生懸命に、熱心に",
      "黒板"
    ]
  },
  {
    "id": 88,
    "type": "conversation",
    "text": "A: Did Saito Dosan like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "own",
      "all the way",
      "in a minute",
      "platform"
    ],
    "answer": 0,
    "translation": "A: Saito Dosanはその自分自身のが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「自分自身の」を意味する own が正解です。",
    "optionTranslations": [
      "自分自身の",
      "わざわざ",
      "すぐに",
      "プラットフォーム"
    ]
  },
  {
    "id": 89,
    "type": "sentence",
    "text": "The most important thing for Matsunaga Hisahide was his (    ).",
    "options": [
      "skill",
      "science",
      "model",
      "leaf"
    ],
    "answer": 2,
    "translation": "Matsunaga Hisahideにとって最も重要なものは彼のモデルでした。",
    "explanation": "文脈から「モデル」を意味する model が正解です。",
    "optionTranslations": [
      "スキル、技術",
      "科学",
      "モデル",
      "葉"
    ]
  },
  {
    "id": 90,
    "type": "sentence",
    "text": "Asakura Yoshikage wanted to (    ) his enemies.",
    "options": [
      "hurry",
      "stop -ing",
      "fall",
      "get together"
    ],
    "answer": 1,
    "translation": "Asakura Yoshikageは敵を～するのをやめるしたかった。",
    "explanation": "文脈から「～するのをやめる」を意味する stop -ing が正解です。",
    "optionTranslations": [
      "いそぐ",
      "～するのをやめる",
      "落ちる",
      "一緒になる"
    ]
  },
  {
    "id": 91,
    "type": "sentence",
    "text": "The most important thing for Honda Tadakatsu was his (    ).",
    "options": [
      "ever",
      "gram",
      "badminton",
      "passage"
    ],
    "answer": 2,
    "translation": "Honda Tadakatsuにとって最も重要なものは彼のバドミントンでした。",
    "explanation": "文脈から「バドミントン」を意味する badminton が正解です。",
    "optionTranslations": [
      "かつて、これまでに",
      "グラム",
      "バドミントン",
      "文脈"
    ]
  },
  {
    "id": 92,
    "type": "conversation",
    "text": "A: What did Imagawa Yoshimoto have?\nB: He had a great (    ).",
    "options": [
      "list",
      "why",
      "hungry",
      "make A of B"
    ],
    "answer": 1,
    "translation": "A: Imagawa Yoshimotoは何を持っていましたか？\nB: 彼は素晴らしいなぜを持っていました。",
    "explanation": "文脈から「なぜ」を意味する why が正解です。",
    "optionTranslations": [
      "リスト",
      "なぜ",
      "お腹がすいた",
      "BからAを作る(材料)"
    ]
  },
  {
    "id": 93,
    "type": "sentence",
    "text": "Miyoshi Nagayoshi wanted to (    ) his enemies.",
    "options": [
      "see",
      "perform",
      "catch",
      "lose one's way"
    ],
    "answer": 1,
    "translation": "Miyoshi Nagayoshiは敵を演じるしたかった。",
    "explanation": "文脈から「演じる」を意味する perform が正解です。",
    "optionTranslations": [
      "見える",
      "演じる",
      "捕まえる",
      "迷子になる"
    ]
  },
  {
    "id": 94,
    "type": "conversation",
    "text": "A: Did Toyotomi Hideyoshi (    ) the battle?\nB: Yes, of course.",
    "options": [
      "come down",
      "find",
      "don't worry about A",
      "understand"
    ],
    "answer": 1,
    "translation": "A: Toyotomi Hideyoshiはその戦いを見つけるしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「見つける」を意味する find が正解です。",
    "optionTranslations": [
      "降りてくる",
      "見つける",
      "Aの心配をする",
      "理解する"
    ]
  },
  {
    "id": 95,
    "type": "sentence",
    "text": "Oda Nobunaga ordered his men to (    ).",
    "options": [
      "asleep",
      "help A (to) do",
      "go to work",
      "leave a message (for A)"
    ],
    "answer": 3,
    "translation": "Oda Nobunagaは部下たちに(Aに)伝言を残すするよう命じました。",
    "explanation": "文脈から「(Aに)伝言を残す」を意味する leave a message (for A) が正解です。",
    "optionTranslations": [
      "眠っている",
      "Aが～するのを手伝う",
      "仕事に行く",
      "(Aに)伝言を残す"
    ]
  },
  {
    "id": 96,
    "type": "sentence",
    "text": "Tachibana Muneshige used a special (    ) in the war.",
    "options": [
      "play",
      "at last",
      "salad",
      "drink"
    ],
    "answer": 0,
    "translation": "Tachibana Muneshigeは戦争で特別なスポーツをする、楽器をを使いました。",
    "explanation": "文脈から「スポーツをする、楽器を」を意味する play が正解です。",
    "optionTranslations": [
      "スポーツをする、楽器を",
      "最後に、ついに",
      "サラダ",
      "飲み物"
    ]
  },
  {
    "id": 97,
    "type": "conversation",
    "text": "A: Did Otani Yoshitsugu (    ) the battle?\nB: Yes, of course.",
    "options": [
      "push",
      "fit",
      "look",
      "tired"
    ],
    "answer": 1,
    "translation": "A: Otani Yoshitsuguはその戦いを合うしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「合う」を意味する fit が正解です。",
    "optionTranslations": [
      "押す",
      "合う",
      "見る",
      "疲れている"
    ]
  },
  {
    "id": 98,
    "type": "sentence",
    "text": "Shibata Katsuie used a special (    ) in the war.",
    "options": [
      "all over the world",
      "umbrella",
      "athlete",
      "tournament"
    ],
    "answer": 2,
    "translation": "Shibata Katsuieは戦争で特別な運動選手を使いました。",
    "explanation": "文脈から「運動選手」を意味する athlete が正解です。",
    "optionTranslations": [
      "世界中で",
      "傘",
      "運動選手",
      "トーナメント"
    ]
  },
  {
    "id": 99,
    "type": "conversation",
    "text": "A: What did Honda Tadakatsu have?\nB: He had a great (    ).",
    "options": [
      "bag",
      "and",
      "national",
      "wallet"
    ],
    "answer": 3,
    "translation": "A: Honda Tadakatsuは何を持っていましたか？\nB: 彼は素晴らしい財布を持っていました。",
    "explanation": "文脈から「財布」を意味する wallet が正解です。",
    "optionTranslations": [
      "バッグ",
      "そして、～と",
      "全国的な、国の",
      "財布"
    ]
  },
  {
    "id": 100,
    "type": "sentence",
    "text": "Matsunaga Hisahide used a special (    ) in the war.",
    "options": [
      "desk",
      "next",
      "kilogram",
      "from A to B"
    ],
    "answer": 1,
    "translation": "Matsunaga Hisahideは戦争で特別な次、隣を使いました。",
    "explanation": "文脈から「次、隣」を意味する next が正解です。",
    "optionTranslations": [
      "勉強机",
      "次、隣",
      "キログラム",
      "AからＢまで"
    ]
  },
  {
    "id": 101,
    "type": "sentence",
    "text": "Katakura Kojuro ordered his men to (    ).",
    "options": [
      "solve",
      "hurry up",
      "get better",
      "add"
    ],
    "answer": 0,
    "translation": "Katakura Kojuroは部下たちに解決するするよう命じました。",
    "explanation": "文脈から「解決する」を意味する solve が正解です。",
    "optionTranslations": [
      "解決する",
      "急ぐ",
      "良くなる",
      "追加する"
    ]
  },
  {
    "id": 102,
    "type": "sentence",
    "text": "Hojo Ujiyasu wanted to (    ) his enemies.",
    "options": [
      "have an interview with A",
      "come true",
      "speak to",
      "get angry"
    ],
    "answer": 3,
    "translation": "Hojo Ujiyasuは敵を怒るしたかった。",
    "explanation": "文脈から「怒る」を意味する get angry が正解です。",
    "optionTranslations": [
      "Aにインタビューする",
      "実現する",
      "～と話す",
      "怒る"
    ]
  },
  {
    "id": 103,
    "type": "sentence",
    "text": "Miyoshi Nagayoshi built a very large (    ).",
    "options": [
      "left",
      "box",
      "window",
      "event"
    ],
    "answer": 3,
    "translation": "Miyoshi Nagayoshiはとても大きなイベントを建てました。",
    "explanation": "文脈から「イベント」を意味する event が正解です。",
    "optionTranslations": [
      "左の",
      "箱",
      "窓",
      "イベント"
    ]
  },
  {
    "id": 104,
    "type": "conversation",
    "text": "A: What did Takenaka Hanbei have?\nB: He had a great (    ).",
    "options": [
      "grew",
      "suitcase",
      "once",
      "how far"
    ],
    "answer": 1,
    "translation": "A: Takenaka Hanbeiは何を持っていましたか？\nB: 彼は素晴らしいスーツケースを持っていました。",
    "explanation": "文脈から「スーツケース」を意味する suitcase が正解です。",
    "optionTranslations": [
      "育った（growの過去形）",
      "スーツケース",
      "一度、かつて",
      "どのくらいの距離"
    ]
  },
  {
    "id": 105,
    "type": "sentence",
    "text": "Ukita Hideie used a special (    ) in the war.",
    "options": [
      "village",
      "at first",
      "present",
      "chocolate"
    ],
    "answer": 2,
    "translation": "Ukita Hideieは戦争で特別なプレゼントを使いました。",
    "explanation": "文脈から「プレゼント」を意味する present が正解です。",
    "optionTranslations": [
      "村",
      "最初",
      "プレゼント",
      "チョコレート"
    ]
  },
  {
    "id": 106,
    "type": "sentence",
    "text": "Tachibana Muneshige wanted to (    ) his enemies.",
    "options": [
      "fight",
      "count",
      "take A to B",
      "catch"
    ],
    "answer": 2,
    "translation": "Tachibana Muneshigeは敵をAをBに連れていくしたかった。",
    "explanation": "文脈から「AをBに連れていく」を意味する take A to B が正解です。",
    "optionTranslations": [
      "けんかをする",
      "数える",
      "AをBに連れていく",
      "捕まえる"
    ]
  },
  {
    "id": 107,
    "type": "sentence",
    "text": "Imagawa Yoshimoto wanted to (    ) his enemies.",
    "options": [
      "finish",
      "act",
      "make a mistake",
      "dry"
    ],
    "answer": 2,
    "translation": "Imagawa Yoshimotoは敵を間違うしたかった。",
    "explanation": "文脈から「間違う」を意味する make a mistake が正解です。",
    "optionTranslations": [
      "終わる、終える",
      "行動する",
      "間違う",
      "乾いている"
    ]
  },
  {
    "id": 108,
    "type": "sentence",
    "text": "Gotou Matabei built a very large (    ).",
    "options": [
      "television",
      "stage",
      "toward",
      "in a minute"
    ],
    "answer": 3,
    "translation": "Gotou Matabeiはとても大きなすぐにを建てました。",
    "explanation": "文脈から「すぐに」を意味する in a minute が正解です。",
    "optionTranslations": [
      "テレビ",
      "ステージ",
      "～に向かって",
      "すぐに"
    ]
  },
  {
    "id": 109,
    "type": "conversation",
    "text": "A: Did Matsunaga Hisahide like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "carpenter",
      "poster",
      "thing",
      "although"
    ],
    "answer": 2,
    "translation": "A: Matsunaga Hisahideはその物が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「物」を意味する thing が正解です。",
    "optionTranslations": [
      "大工",
      "ポスター",
      "物",
      "～だけれども"
    ]
  },
  {
    "id": 110,
    "type": "conversation",
    "text": "A: What did Todo Takatora have?\nB: He had a great (    ).",
    "options": [
      "anywhere",
      "tower",
      "in the world",
      "drove"
    ],
    "answer": 3,
    "translation": "A: Todo Takatoraは何を持っていましたか？\nB: 彼は素晴らしい運転した（driveの過去を持っていました。",
    "explanation": "文脈から「運転した（driveの過去」を意味する drove が正解です。",
    "optionTranslations": [
      "どこにも",
      "塔",
      "世界中で",
      "運転した（driveの過去"
    ]
  },
  {
    "id": 111,
    "type": "conversation",
    "text": "A: What did Shibata Katsuie have?\nB: He had a great (    ).",
    "options": [
      "tournament",
      "bathroom",
      "hour",
      "city"
    ],
    "answer": 0,
    "translation": "A: Shibata Katsuieは何を持っていましたか？\nB: 彼は素晴らしいトーナメントを持っていました。",
    "explanation": "文脈から「トーナメント」を意味する tournament が正解です。",
    "optionTranslations": [
      "トーナメント",
      "風呂場、トイレ",
      "1時間",
      "市"
    ]
  },
  {
    "id": 112,
    "type": "sentence",
    "text": "The most important thing for Tachibana Muneshige was his (    ).",
    "options": [
      "war",
      "country",
      "chance",
      "race"
    ],
    "answer": 0,
    "translation": "Tachibana Muneshigeにとって最も重要なものは彼の戦争でした。",
    "explanation": "文脈から「戦争」を意味する war が正解です。",
    "optionTranslations": [
      "戦争",
      "国",
      "チャンス、機会",
      "レース"
    ]
  },
  {
    "id": 113,
    "type": "sentence",
    "text": "Takeda Shingen built a very large (    ).",
    "options": [
      "astronaut",
      "around",
      "happy",
      "sharp"
    ],
    "answer": 3,
    "translation": "Takeda Shingenはとても大きなするどい、とがったを建てました。",
    "explanation": "文脈から「するどい、とがった」を意味する sharp が正解です。",
    "optionTranslations": [
      "宇宙飛行士",
      "～の周りに",
      "嬉しい、幸せ",
      "するどい、とがった"
    ]
  },
  {
    "id": 114,
    "type": "sentence",
    "text": "The most important thing for Takenaka Hanbei was his (    ).",
    "options": [
      "a friend of mine",
      "bottom",
      "locker",
      "first of all"
    ],
    "answer": 0,
    "translation": "Takenaka Hanbeiにとって最も重要なものは彼の私の友達でした。",
    "explanation": "文脈から「私の友達」を意味する a friend of mine が正解です。",
    "optionTranslations": [
      "私の友達",
      "底",
      "ロッカー",
      "最初に、まず"
    ]
  },
  {
    "id": 115,
    "type": "sentence",
    "text": "The most important thing for Katakura Kojuro was his (    ).",
    "options": [
      "television",
      "invited",
      "for free",
      "tour"
    ],
    "answer": 3,
    "translation": "Katakura Kojuroにとって最も重要なものは彼のツアーでした。",
    "explanation": "文脈から「ツアー」を意味する tour が正解です。",
    "optionTranslations": [
      "テレビ",
      "招待した（inviteの過去",
      "無料で",
      "ツアー"
    ]
  },
  {
    "id": 116,
    "type": "sentence",
    "text": "Maeda Toshiie wanted to (    ) his enemies.",
    "options": [
      "spend",
      "throw",
      "go",
      "climb"
    ],
    "answer": 3,
    "translation": "Maeda Toshiieは敵を登るしたかった。",
    "explanation": "文脈から「登る」を意味する climb が正解です。",
    "optionTranslations": [
      "過ごす、お金をついやす",
      "投げる",
      "行く",
      "登る"
    ]
  },
  {
    "id": 117,
    "type": "conversation",
    "text": "A: Did Kobayakawa Hideaki like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "down",
      "after a while",
      "someday",
      "on Friday"
    ],
    "answer": 1,
    "translation": "A: Kobayakawa Hideakiはそのしばらくしてが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「しばらくして」を意味する after a while が正解です。",
    "optionTranslations": [
      "下",
      "しばらくして",
      "いつか",
      "金曜日に"
    ]
  },
  {
    "id": 118,
    "type": "sentence",
    "text": "Naoe Kanetsugu built a very large (    ).",
    "options": [
      "video",
      "match",
      "at",
      "fair"
    ],
    "answer": 1,
    "translation": "Naoe Kanetsuguはとても大きなマッチ、適合を建てました。",
    "explanation": "文脈から「マッチ、適合」を意味する match が正解です。",
    "optionTranslations": [
      "ビデオ",
      "マッチ、適合",
      "～で",
      "公平"
    ]
  },
  {
    "id": 119,
    "type": "conversation",
    "text": "A: Did Date Masamune like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "meat",
      "page",
      "dress",
      "church"
    ],
    "answer": 1,
    "translation": "A: Date Masamuneはそのページが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「ページ」を意味する page が正解です。",
    "optionTranslations": [
      "肉",
      "ページ",
      "ワンピース",
      "教会"
    ]
  },
  {
    "id": 120,
    "type": "sentence",
    "text": "Shibata Katsuie was a very (    ) person.",
    "options": [
      "fine",
      "heavy",
      "wonderful",
      "wide"
    ],
    "answer": 2,
    "translation": "Shibata Katsuieはとても素晴らしい人物でした。",
    "explanation": "文脈から「素晴らしい」を意味する wonderful が正解です。",
    "optionTranslations": [
      "良い",
      "重い",
      "素晴らしい",
      "幅が広い"
    ]
  },
  {
    "id": 121,
    "type": "sentence",
    "text": "Takeda Shingen built a very large (    ).",
    "options": [
      "snowboard",
      "snake",
      "before",
      "opinion"
    ],
    "answer": 0,
    "translation": "Takeda Shingenはとても大きなスノーボードを建てました。",
    "explanation": "文脈から「スノーボード」を意味する snowboard が正解です。",
    "optionTranslations": [
      "スノーボード",
      "ヘビ",
      "～の前に",
      "意見"
    ]
  },
  {
    "id": 122,
    "type": "conversation",
    "text": "A: Did Mori Motonari like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "front",
      "ghost",
      "knee",
      "it"
    ],
    "answer": 2,
    "translation": "A: Mori Motonariはそのひざが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「ひざ」を意味する knee が正解です。",
    "optionTranslations": [
      "前",
      "おばけ、幽霊",
      "ひざ",
      "それ"
    ]
  },
  {
    "id": 123,
    "type": "sentence",
    "text": "Maeda Toshiie wanted to (    ) his enemies.",
    "options": [
      "anyway",
      "ask (A) for",
      "show",
      "kick"
    ],
    "answer": 3,
    "translation": "Maeda Toshiieは敵を蹴るしたかった。",
    "explanation": "文脈から「蹴る」を意味する kick が正解です。",
    "optionTranslations": [
      "とにかく",
      "(A)に～を求める",
      "見せる",
      "蹴る"
    ]
  },
  {
    "id": 124,
    "type": "sentence",
    "text": "Asakura Yoshikage used a special (    ) in the war.",
    "options": [
      "sign",
      "farm",
      "by boat",
      "notice"
    ],
    "answer": 0,
    "translation": "Asakura Yoshikageは戦争で特別なサイン、署名を使いました。",
    "explanation": "文脈から「サイン、署名」を意味する sign が正解です。",
    "optionTranslations": [
      "サイン、署名",
      "農場",
      "ボートで",
      "知らせ"
    ]
  },
  {
    "id": 125,
    "type": "sentence",
    "text": "Honda Tadakatsu built a very large (    ).",
    "options": [
      "stopped",
      "more than",
      "uniform",
      "male"
    ],
    "answer": 0,
    "translation": "Honda Tadakatsuはとても大きな止まった、止めた（stopを建てました。",
    "explanation": "文脈から「止まった、止めた（stop」を意味する stopped が正解です。",
    "optionTranslations": [
      "止まった、止めた（stop",
      "～よりもっと",
      "ユニフォーム、制服",
      "男性"
    ]
  },
  {
    "id": 126,
    "type": "conversation",
    "text": "A: Did Sanada Yukimura like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "everywhere",
      "stop",
      "reporter",
      "last"
    ],
    "answer": 0,
    "translation": "A: Sanada Yukimuraはそのどこでもが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「どこでも」を意味する everywhere が正解です。",
    "optionTranslations": [
      "どこでも",
      "停止",
      "リポーター",
      "最後の"
    ]
  },
  {
    "id": 127,
    "type": "sentence",
    "text": "Hosokawa Tadaoki built a very large (    ).",
    "options": [
      "in the future",
      "are",
      "desk",
      "as well as"
    ],
    "answer": 2,
    "translation": "Hosokawa Tadaokiはとても大きな勉強机を建てました。",
    "explanation": "文脈から「勉強机」を意味する desk が正解です。",
    "optionTranslations": [
      "将来的に、将来",
      "you/we/theyのbe動詞",
      "勉強机",
      "同様に"
    ]
  },
  {
    "id": 128,
    "type": "conversation",
    "text": "A: Did Takenaka Hanbei (    ) the battle?\nB: Yes, of course.",
    "options": [
      "as soon as possible",
      "oversleep",
      "tell A to do",
      "write"
    ],
    "answer": 0,
    "translation": "A: Takenaka Hanbeiはその戦いをできるだけ早くしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「できるだけ早く」を意味する as soon as possible が正解です。",
    "optionTranslations": [
      "できるだけ早く",
      "寝坊する",
      "Aに～するよう言う",
      "書く"
    ]
  },
  {
    "id": 129,
    "type": "sentence",
    "text": "Matsunaga Hisahide wanted to (    ) his enemies.",
    "options": [
      "practice",
      "turn down",
      "be popular with A",
      "give A a hand"
    ],
    "answer": 2,
    "translation": "Matsunaga Hisahideは敵をAに人気があるしたかった。",
    "explanation": "文脈から「Aに人気がある」を意味する be popular with A が正解です。",
    "optionTranslations": [
      "練習する",
      "(音などを)下げる、断る",
      "Aに人気がある",
      "Aを手伝う"
    ]
  },
  {
    "id": 130,
    "type": "conversation",
    "text": "A: Did Hosokawa Tadaoki like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "athlete",
      "mountain",
      "brother",
      "dictionary"
    ],
    "answer": 1,
    "translation": "A: Hosokawa Tadaokiはその山が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「山」を意味する mountain が正解です。",
    "optionTranslations": [
      "運動選手",
      "山",
      "兄弟",
      "辞書"
    ]
  },
  {
    "id": 131,
    "type": "sentence",
    "text": "Otani Yoshitsugu used a special (    ) in the war.",
    "options": [
      "because",
      "date",
      "tooth",
      "website"
    ],
    "answer": 3,
    "translation": "Otani Yoshitsuguは戦争で特別なウェブサイトを使いました。",
    "explanation": "文脈から「ウェブサイト」を意味する website が正解です。",
    "optionTranslations": [
      "なぜなら",
      "日付",
      "歯（1本）",
      "ウェブサイト"
    ]
  },
  {
    "id": 132,
    "type": "conversation",
    "text": "A: Did Kobayakawa Hideaki like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "husband",
      "zoo",
      "wore",
      "stage"
    ],
    "answer": 0,
    "translation": "A: Kobayakawa Hideakiはその夫が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「夫」を意味する husband が正解です。",
    "optionTranslations": [
      "夫",
      "動物園",
      "着ていた（wearの過去",
      "ステージ"
    ]
  },
  {
    "id": 133,
    "type": "sentence",
    "text": "Date Masamune used a special (    ) in the war.",
    "options": [
      "still",
      "picnic",
      "grandson",
      "glove"
    ],
    "answer": 1,
    "translation": "Date Masamuneは戦争で特別なピクニックを使いました。",
    "explanation": "文脈から「ピクニック」を意味する picnic が正解です。",
    "optionTranslations": [
      "まだ",
      "ピクニック",
      "孫（男）",
      "手袋"
    ]
  },
  {
    "id": 134,
    "type": "conversation",
    "text": "A: Did Miyoshi Nagayoshi (    ) the battle?\nB: Yes, of course.",
    "options": [
      "make friends",
      "return",
      "push",
      "go to bed"
    ],
    "answer": 0,
    "translation": "A: Miyoshi Nagayoshiはその戦いを友達を作るしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「友達を作る」を意味する make friends が正解です。",
    "optionTranslations": [
      "友達を作る",
      "返却する、返す",
      "押す",
      "ベッドに入る"
    ]
  },
  {
    "id": 135,
    "type": "sentence",
    "text": "The most important thing for Ukita Hideie was his (    ).",
    "options": [
      "meal",
      "chef",
      "track",
      "joke"
    ],
    "answer": 0,
    "translation": "Ukita Hideieにとって最も重要なものは彼の食事でした。",
    "explanation": "文脈から「食事」を意味する meal が正解です。",
    "optionTranslations": [
      "食事",
      "シェフ",
      "トラック",
      "ジョーク、冗談"
    ]
  },
  {
    "id": 136,
    "type": "sentence",
    "text": "The most important thing for Ii Naomasa was his (    ).",
    "options": [
      "grandparents",
      "movie",
      "someone",
      "where to go"
    ],
    "answer": 0,
    "translation": "Ii Naomasaにとって最も重要なものは彼の祖父母でした。",
    "explanation": "文脈から「祖父母」を意味する grandparents が正解です。",
    "optionTranslations": [
      "祖父母",
      "映画",
      "誰か",
      "行くべきところ"
    ]
  },
  {
    "id": 137,
    "type": "sentence",
    "text": "The most important thing for Asakura Yoshikage was his (    ).",
    "options": [
      "customer",
      "next to",
      "in the afternoon",
      "hard"
    ],
    "answer": 1,
    "translation": "Asakura Yoshikageにとって最も重要なものは彼の～の隣、次でした。",
    "explanation": "文脈から「～の隣、次」を意味する next to が正解です。",
    "optionTranslations": [
      "客",
      "～の隣、次",
      "午後に",
      "一生懸命に、熱心に"
    ]
  },
  {
    "id": 138,
    "type": "conversation",
    "text": "A: Why did Amago Tsunehisa (    )?\nB: Because it was necessary.",
    "options": [
      "survive",
      "kick",
      "hike",
      "smoke"
    ],
    "answer": 0,
    "translation": "A: なぜAmago Tsunehisaは生き残るしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「生き残る」を意味する survive が正解です。",
    "optionTranslations": [
      "生き残る",
      "蹴る",
      "ハイキングをする",
      "タバコを吸う"
    ]
  },
  {
    "id": 139,
    "type": "sentence",
    "text": "It is a (    ) story about Sanada Yukimura.",
    "options": [
      "simple",
      "glad",
      "safe",
      "be filled with"
    ],
    "answer": 3,
    "translation": "それはSanada Yukimuraについての～でいっぱい話です。",
    "explanation": "文脈から「～でいっぱい」を意味する be filled with が正解です。",
    "optionTranslations": [
      "簡単な、シンプルな",
      "嬉しい",
      "安全な",
      "～でいっぱい"
    ]
  },
  {
    "id": 140,
    "type": "sentence",
    "text": "Akechi Mitsuhide built a very large (    ).",
    "options": [
      "meat",
      "lunchbox",
      "magazine",
      "question"
    ],
    "answer": 1,
    "translation": "Akechi Mitsuhideはとても大きな弁当を建てました。",
    "explanation": "文脈から「弁当」を意味する lunchbox が正解です。",
    "optionTranslations": [
      "肉",
      "弁当",
      "雑誌",
      "質問"
    ]
  },
  {
    "id": 141,
    "type": "conversation",
    "text": "A: Did Honda Tadakatsu (    ) the battle?\nB: Yes, of course.",
    "options": [
      "make money",
      "wait for",
      "wet",
      "have many things to do"
    ],
    "answer": 1,
    "translation": "A: Honda Tadakatsuはその戦いを～を待つしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「～を待つ」を意味する wait for が正解です。",
    "optionTranslations": [
      "お金を稼ぐ",
      "～を待つ",
      "濡れている",
      "やることがたくさんある"
    ]
  },
  {
    "id": 142,
    "type": "sentence",
    "text": "Kuroda Kanbei used a special (    ) in the war.",
    "options": [
      "pizza",
      "decoration",
      "several",
      "parent"
    ],
    "answer": 2,
    "translation": "Kuroda Kanbeiは戦争で特別ないくつかのを使いました。",
    "explanation": "文脈から「いくつかの」を意味する several が正解です。",
    "optionTranslations": [
      "ピザ",
      "飾り",
      "いくつかの",
      "親"
    ]
  },
  {
    "id": 143,
    "type": "conversation",
    "text": "A: Did Imagawa Yoshimoto like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "then",
      "headache",
      "science",
      "while"
    ],
    "answer": 3,
    "translation": "A: Imagawa Yoshimotoはその～する間が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「～する間」を意味する while が正解です。",
    "optionTranslations": [
      "その時",
      "頭痛",
      "科学",
      "～する間"
    ]
  },
  {
    "id": 144,
    "type": "sentence",
    "text": "Mori Ranmaru used a special (    ) in the war.",
    "options": [
      "sadly",
      "speed",
      "clear",
      "language"
    ],
    "answer": 3,
    "translation": "Mori Ranmaruは戦争で特別な言語を使いました。",
    "explanation": "文脈から「言語」を意味する language が正解です。",
    "optionTranslations": [
      "悲しそうに",
      "スピード",
      "明らかな、透明な、晴れ",
      "言語"
    ]
  },
  {
    "id": 145,
    "type": "sentence",
    "text": "The most important thing for Mori Motonari was his (    ).",
    "options": [
      "gas station",
      "winner",
      "award",
      "plane"
    ],
    "answer": 3,
    "translation": "Mori Motonariにとって最も重要なものは彼の飛行機でした。",
    "explanation": "文脈から「飛行機」を意味する plane が正解です。",
    "optionTranslations": [
      "ガソリンスタンド",
      "勝者、受賞者",
      "賞",
      "飛行機"
    ]
  },
  {
    "id": 146,
    "type": "sentence",
    "text": "The most important thing for Uesugi Kagekatsu was his (    ).",
    "options": [
      "hungry",
      "between",
      "like to do",
      "around"
    ],
    "answer": 2,
    "translation": "Uesugi Kagekatsuにとって最も重要なものは彼の～するのが好きでした。",
    "explanation": "文脈から「～するのが好き」を意味する like to do が正解です。",
    "optionTranslations": [
      "お腹がすいた",
      "～の間",
      "～するのが好き",
      "～の周りに"
    ]
  },
  {
    "id": 147,
    "type": "sentence",
    "text": "Otani Yoshitsugu built a very large (    ).",
    "options": [
      "service",
      "where to go",
      "fish",
      "father"
    ],
    "answer": 0,
    "translation": "Otani Yoshitsuguはとても大きなサービスを建てました。",
    "explanation": "文脈から「サービス」を意味する service が正解です。",
    "optionTranslations": [
      "サービス",
      "行くべきところ",
      "魚",
      "父"
    ]
  },
  {
    "id": 148,
    "type": "sentence",
    "text": "Tokugawa Ieyasu used a special (    ) in the war.",
    "options": [
      "more than",
      "public",
      "recipe",
      "by"
    ],
    "answer": 3,
    "translation": "Tokugawa Ieyasuは戦争で特別な～によってを使いました。",
    "explanation": "文脈から「～によって」を意味する by が正解です。",
    "optionTranslations": [
      "～よりもっと",
      "公の",
      "レシピ",
      "～によって"
    ]
  },
  {
    "id": 149,
    "type": "sentence",
    "text": "Miyoshi Nagayoshi wanted to (    ) his enemies.",
    "options": [
      "understand",
      "try on",
      "think",
      "have a cold"
    ],
    "answer": 2,
    "translation": "Miyoshi Nagayoshiは敵を思う、考えるしたかった。",
    "explanation": "文脈から「思う、考える」を意味する think が正解です。",
    "optionTranslations": [
      "理解する",
      "試着する",
      "思う、考える",
      "風邪をひいている"
    ]
  },
  {
    "id": 150,
    "type": "sentence",
    "text": "Hosokawa Tadaoki built a very large (    ).",
    "options": [
      "heart",
      "left",
      "all",
      "play"
    ],
    "answer": 2,
    "translation": "Hosokawa Tadaokiはとても大きな全てを建てました。",
    "explanation": "文脈から「全て」を意味する all が正解です。",
    "optionTranslations": [
      "心臓",
      "左の",
      "全て",
      "スポーツをする、楽器を"
    ]
  },
  {
    "id": 151,
    "type": "sentence",
    "text": "Honda Tadakatsu ordered his men to (    ).",
    "options": [
      "travel to",
      "lend",
      "make",
      "say"
    ],
    "answer": 3,
    "translation": "Honda Tadakatsuは部下たちに言うするよう命じました。",
    "explanation": "文脈から「言う」を意味する say が正解です。",
    "optionTranslations": [
      "～に旅行に行く",
      "貸す",
      "作る",
      "言う"
    ]
  },
  {
    "id": 152,
    "type": "conversation",
    "text": "A: What did Takenaka Hanbei have?\nB: He had a great (    ).",
    "options": [
      "magazine",
      "decoration",
      "ceiling",
      "bottom"
    ],
    "answer": 3,
    "translation": "A: Takenaka Hanbeiは何を持っていましたか？\nB: 彼は素晴らしい底を持っていました。",
    "explanation": "文脈から「底」を意味する bottom が正解です。",
    "optionTranslations": [
      "雑誌",
      "飾り",
      "天井",
      "底"
    ]
  },
  {
    "id": 153,
    "type": "sentence",
    "text": "Ii Naomasa built a very large (    ).",
    "options": [
      "action",
      "dress",
      "call",
      "news"
    ],
    "answer": 3,
    "translation": "Ii Naomasaはとても大きなニュースを建てました。",
    "explanation": "文脈から「ニュース」を意味する news が正解です。",
    "optionTranslations": [
      "アクション、行動",
      "ワンピース",
      "電話",
      "ニュース"
    ]
  },
  {
    "id": 154,
    "type": "conversation",
    "text": "A: Why did Hojo Ujiyasu (    )?\nB: Because it was necessary.",
    "options": [
      "wait for",
      "luckily",
      "walk",
      "hope"
    ],
    "answer": 3,
    "translation": "A: なぜHojo Ujiyasuは望むしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「望む」を意味する hope が正解です。",
    "optionTranslations": [
      "～を待つ",
      "運よく",
      "歩く",
      "望む"
    ]
  },
  {
    "id": 155,
    "type": "conversation",
    "text": "A: What did Uesugi Kagekatsu have?\nB: He had a great (    ).",
    "options": [
      "vegetable",
      "department store",
      "garbage",
      "winter"
    ],
    "answer": 0,
    "translation": "A: Uesugi Kagekatsuは何を持っていましたか？\nB: 彼は素晴らしい野菜を持っていました。",
    "explanation": "文脈から「野菜」を意味する vegetable が正解です。",
    "optionTranslations": [
      "野菜",
      "デパート",
      "ゴミ",
      "冬"
    ]
  },
  {
    "id": 156,
    "type": "sentence",
    "text": "The most important thing for Otani Yoshitsugu was his (    ).",
    "options": [
      "scissors",
      "right away",
      "magazine",
      "secret"
    ],
    "answer": 0,
    "translation": "Otani Yoshitsuguにとって最も重要なものは彼のはさみでした。",
    "explanation": "文脈から「はさみ」を意味する scissors が正解です。",
    "optionTranslations": [
      "はさみ",
      "すぐに",
      "雑誌",
      "秘密"
    ]
  },
  {
    "id": 157,
    "type": "sentence",
    "text": "Takeda Shingen built a very large (    ).",
    "options": [
      "fever",
      "desk",
      "this morning",
      "shell"
    ],
    "answer": 0,
    "translation": "Takeda Shingenはとても大きな熱を建てました。",
    "explanation": "文脈から「熱」を意味する fever が正解です。",
    "optionTranslations": [
      "熱",
      "勉強机",
      "今朝",
      "貝"
    ]
  },
  {
    "id": 158,
    "type": "sentence",
    "text": "It was difficult for Date Masamune to (    ).",
    "options": [
      "coldly",
      "follow",
      "forget",
      "stay in"
    ],
    "answer": 3,
    "translation": "Date Masamuneにとって～に滞在するすることは困難でした。",
    "explanation": "文脈から「～に滞在する」を意味する stay in が正解です。",
    "optionTranslations": [
      "冷たく",
      "ついていく",
      "忘れる",
      "～に滞在する"
    ]
  },
  {
    "id": 159,
    "type": "sentence",
    "text": "The most important thing for Katakura Kojuro was his (    ).",
    "options": [
      "firework",
      "importance",
      "lady",
      "word"
    ],
    "answer": 1,
    "translation": "Katakura Kojuroにとって最も重要なものは彼の重要性でした。",
    "explanation": "文脈から「重要性」を意味する importance が正解です。",
    "optionTranslations": [
      "花火",
      "重要性",
      "女性、淑女",
      "言葉、語"
    ]
  },
  {
    "id": 160,
    "type": "conversation",
    "text": "A: What did Date Masamune have?\nB: He had a great (    ).",
    "options": [
      "chance",
      "meeting",
      "maybe",
      "at work"
    ],
    "answer": 0,
    "translation": "A: Date Masamuneは何を持っていましたか？\nB: 彼は素晴らしいチャンス、機会を持っていました。",
    "explanation": "文脈から「チャンス、機会」を意味する chance が正解です。",
    "optionTranslations": [
      "チャンス、機会",
      "会議",
      "たぶん",
      "仕事で、職場で"
    ]
  },
  {
    "id": 161,
    "type": "sentence",
    "text": "Kobayakawa Hideaki used a special (    ) in the war.",
    "options": [
      "nature",
      "back",
      "by oneself",
      "date"
    ],
    "answer": 0,
    "translation": "Kobayakawa Hideakiは戦争で特別な自然を使いました。",
    "explanation": "文脈から「自然」を意味する nature が正解です。",
    "optionTranslations": [
      "自然",
      "後ろに、戻って",
      "自分で",
      "日付"
    ]
  },
  {
    "id": 162,
    "type": "sentence",
    "text": "Asakura Yoshikage ordered his men to (    ).",
    "options": [
      "be interested in",
      "play tennis",
      "be scared of",
      "jump"
    ],
    "answer": 1,
    "translation": "Asakura Yoshikageは部下たちにテニスをするするよう命じました。",
    "explanation": "文脈から「テニスをする」を意味する play tennis が正解です。",
    "optionTranslations": [
      "～に興味がある",
      "テニスをする",
      "～をおそれる",
      "ジャンプする"
    ]
  },
  {
    "id": 163,
    "type": "sentence",
    "text": "The most important thing for Date Masamune was his (    ).",
    "options": [
      "like -ing",
      "game",
      "trouble",
      "street"
    ],
    "answer": 0,
    "translation": "Date Masamuneにとって最も重要なものは彼の～するのが好きでした。",
    "explanation": "文脈から「～するのが好き」を意味する like -ing が正解です。",
    "optionTranslations": [
      "～するのが好き",
      "ゲーム",
      "トラブル、問題",
      "道路"
    ]
  },
  {
    "id": 164,
    "type": "conversation",
    "text": "A: Why did Kobayakawa Hideaki (    )?\nB: Because it was necessary.",
    "options": [
      "leave a message (for A)",
      "disappear",
      "have many things to do",
      "fail"
    ],
    "answer": 3,
    "translation": "A: なぜKobayakawa Hideakiは失敗するしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「失敗する」を意味する fail が正解です。",
    "optionTranslations": [
      "(Aに)伝言を残す",
      "消える、姿を消す",
      "やることがたくさんある",
      "失敗する"
    ]
  },
  {
    "id": 165,
    "type": "conversation",
    "text": "A: What did Maeda Toshiie have?\nB: He had a great (    ).",
    "options": [
      "beach",
      "stomach",
      "carnival",
      "sentence"
    ],
    "answer": 2,
    "translation": "A: Maeda Toshiieは何を持っていましたか？\nB: 彼は素晴らしいカーニバルを持っていました。",
    "explanation": "文脈から「カーニバル」を意味する carnival が正解です。",
    "optionTranslations": [
      "ビーチ、海岸",
      "お腹、胃",
      "カーニバル",
      "文、文章"
    ]
  },
  {
    "id": 166,
    "type": "conversation",
    "text": "A: What did Kuroda Kanbei have?\nB: He had a great (    ).",
    "options": [
      "science",
      "sound",
      "ticket",
      "website"
    ],
    "answer": 2,
    "translation": "A: Kuroda Kanbeiは何を持っていましたか？\nB: 彼は素晴らしいチケット、券を持っていました。",
    "explanation": "文脈から「チケット、券」を意味する ticket が正解です。",
    "optionTranslations": [
      "科学",
      "音",
      "チケット、券",
      "ウェブサイト"
    ]
  },
  {
    "id": 167,
    "type": "sentence",
    "text": "The most important thing for Shimazu Yoshihiro was his (    ).",
    "options": [
      "book",
      "concert",
      "bridge",
      "whose"
    ],
    "answer": 2,
    "translation": "Shimazu Yoshihiroにとって最も重要なものは彼の橋でした。",
    "explanation": "文脈から「橋」を意味する bridge が正解です。",
    "optionTranslations": [
      "本",
      "コンサート",
      "橋",
      "誰の"
    ]
  },
  {
    "id": 168,
    "type": "conversation",
    "text": "A: Did Saito Dosan (    ) the battle?\nB: Yes, of course.",
    "options": [
      "record",
      "try on",
      "stay with",
      "graduate from"
    ],
    "answer": 2,
    "translation": "A: Saito Dosanはその戦いを～と滞在するしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「～と滞在する」を意味する stay with が正解です。",
    "optionTranslations": [
      "記録する",
      "試着する",
      "～と滞在する",
      "～を卒業する"
    ]
  },
  {
    "id": 169,
    "type": "sentence",
    "text": "Saito Dosan wanted to (    ) his enemies.",
    "options": [
      "as soon as possible",
      "get angry",
      "go back",
      "take"
    ],
    "answer": 3,
    "translation": "Saito Dosanは敵を取るしたかった。",
    "explanation": "文脈から「取る」を意味する take が正解です。",
    "optionTranslations": [
      "できるだけ早く",
      "怒る",
      "帰る、戻る",
      "取る"
    ]
  },
  {
    "id": 170,
    "type": "sentence",
    "text": "The most important thing for Ii Naomasa was his (    ).",
    "options": [
      "peace",
      "calendar",
      "program",
      "a lot of"
    ],
    "answer": 3,
    "translation": "Ii Naomasaにとって最も重要なものは彼のたくさんのでした。",
    "explanation": "文脈から「たくさんの」を意味する a lot of が正解です。",
    "optionTranslations": [
      "平和",
      "カレンダー",
      "プログラム",
      "たくさんの"
    ]
  },
  {
    "id": 171,
    "type": "sentence",
    "text": "Otani Yoshitsugu used a special (    ) in the war.",
    "options": [
      "magazine",
      "hungry",
      "a glass of",
      "saw"
    ],
    "answer": 3,
    "translation": "Otani Yoshitsuguは戦争で特別な見えた（seeの過去形）を使いました。",
    "explanation": "文脈から「見えた（seeの過去形）」を意味する saw が正解です。",
    "optionTranslations": [
      "雑誌",
      "お腹がすいた",
      "コップ1杯の～",
      "見えた（seeの過去形）"
    ]
  },
  {
    "id": 172,
    "type": "conversation",
    "text": "A: Did Matsunaga Hisahide like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "a little",
      "south",
      "step",
      "hobby"
    ],
    "answer": 2,
    "translation": "A: Matsunaga Hisahideはそのステップ、段階が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「ステップ、段階」を意味する step が正解です。",
    "optionTranslations": [
      "少し",
      "南の",
      "ステップ、段階",
      "趣味"
    ]
  },
  {
    "id": 173,
    "type": "sentence",
    "text": "Todo Takatora wanted to (    ) his enemies.",
    "options": [
      "marry",
      "exercise",
      "fail",
      "prepare"
    ],
    "answer": 3,
    "translation": "Todo Takatoraは敵を準備をするしたかった。",
    "explanation": "文脈から「準備をする」を意味する prepare が正解です。",
    "optionTranslations": [
      "結婚する",
      "運動する",
      "失敗する",
      "準備をする"
    ]
  },
  {
    "id": 174,
    "type": "sentence",
    "text": "Ii Naomasa used a special (    ) in the war.",
    "options": [
      "some",
      "meal",
      "diary",
      "price"
    ],
    "answer": 0,
    "translation": "Ii Naomasaは戦争で特別ないくつかの、いくらかのを使いました。",
    "explanation": "文脈から「いくつかの、いくらかの」を意味する some が正解です。",
    "optionTranslations": [
      "いくつかの、いくらかの",
      "食事",
      "日記",
      "価格、値段"
    ]
  },
  {
    "id": 175,
    "type": "conversation",
    "text": "A: Did Shimazu Yoshihiro (    ) the battle?\nB: Yes, of course.",
    "options": [
      "take a break",
      "draw",
      "pass",
      "dry"
    ],
    "answer": 2,
    "translation": "A: Shimazu Yoshihiroはその戦いを通過する、過ぎるしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「通過する、過ぎる」を意味する pass が正解です。",
    "optionTranslations": [
      "休憩する",
      "線を引く、黒で絵を描く",
      "通過する、過ぎる",
      "乾いている"
    ]
  },
  {
    "id": 176,
    "type": "sentence",
    "text": "It was difficult for Oda Nobunaga to (    ).",
    "options": [
      "get",
      "be afraid of",
      "jog",
      "do well (on)"
    ],
    "answer": 1,
    "translation": "Oda Nobunagaにとって～を怖がるすることは困難でした。",
    "explanation": "文脈から「～を怖がる」を意味する be afraid of が正解です。",
    "optionTranslations": [
      "得る",
      "～を怖がる",
      "ジョギングする",
      "うまくやる"
    ]
  },
  {
    "id": 177,
    "type": "conversation",
    "text": "A: Did Takenaka Hanbei (    ) the battle?\nB: Yes, of course.",
    "options": [
      "stop",
      "return",
      "write",
      "surprised"
    ],
    "answer": 2,
    "translation": "A: Takenaka Hanbeiはその戦いを書くしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「書く」を意味する write が正解です。",
    "optionTranslations": [
      "止まる、止める",
      "返却する、返す",
      "書く",
      "驚く"
    ]
  },
  {
    "id": 178,
    "type": "sentence",
    "text": "Hojo Ujiyasu built a very large (    ).",
    "options": [
      "exit",
      "history",
      "both A and B",
      "model"
    ],
    "answer": 0,
    "translation": "Hojo Ujiyasuはとても大きな出口を建てました。",
    "explanation": "文脈から「出口」を意味する exit が正解です。",
    "optionTranslations": [
      "出口",
      "歴史",
      "AとBの両方",
      "モデル"
    ]
  },
  {
    "id": 179,
    "type": "conversation",
    "text": "A: Did Hosokawa Tadaoki like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "knives",
      "power",
      "fast",
      "doctor"
    ],
    "answer": 1,
    "translation": "A: Hosokawa Tadaokiはそのパワー、力が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「パワー、力」を意味する power が正解です。",
    "optionTranslations": [
      "ナイフ（複数形）",
      "パワー、力",
      "早い（スピード）",
      "医者"
    ]
  },
  {
    "id": 180,
    "type": "sentence",
    "text": "Oda Nobunaga wanted to (    ) his enemies.",
    "options": [
      "take part in",
      "cry",
      "busily",
      "get angry"
    ],
    "answer": 2,
    "translation": "Oda Nobunagaは敵を忙しくしたかった。",
    "explanation": "文脈から「忙しく」を意味する busily が正解です。",
    "optionTranslations": [
      "～に参加する",
      "泣く",
      "忙しく",
      "怒る"
    ]
  },
  {
    "id": 181,
    "type": "conversation",
    "text": "A: What did Otani Yoshitsugu have?\nB: He had a great (    ).",
    "options": [
      "public",
      "meeting",
      "upstairs",
      "telephone"
    ],
    "answer": 0,
    "translation": "A: Otani Yoshitsuguは何を持っていましたか？\nB: 彼は素晴らしい公のを持っていました。",
    "explanation": "文脈から「公の」を意味する public が正解です。",
    "optionTranslations": [
      "公の",
      "会議",
      "上階の",
      "電話"
    ]
  },
  {
    "id": 182,
    "type": "conversation",
    "text": "A: Did Takeda Shingen (    ) the battle?\nB: Yes, of course.",
    "options": [
      "shout at",
      "snow",
      "solve",
      "hear about"
    ],
    "answer": 3,
    "translation": "A: Takeda Shingenはその戦いを～のうわさを聞くしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「～のうわさを聞く」を意味する hear about が正解です。",
    "optionTranslations": [
      "～に向かって叫ぶ",
      "雪が降る",
      "解決する",
      "～のうわさを聞く"
    ]
  },
  {
    "id": 183,
    "type": "sentence",
    "text": "The most important thing for Hosokawa Tadaoki was his (    ).",
    "options": [
      "importance",
      "hill",
      "some",
      "shell"
    ],
    "answer": 1,
    "translation": "Hosokawa Tadaokiにとって最も重要なものは彼の丘でした。",
    "explanation": "文脈から「丘」を意味する hill が正解です。",
    "optionTranslations": [
      "重要性",
      "丘",
      "いくつかの、いくらかの",
      "貝"
    ]
  },
  {
    "id": 184,
    "type": "sentence",
    "text": "It was difficult for Amago Tsunehisa to (    ).",
    "options": [
      "swim",
      "get up",
      "more and more",
      "think of"
    ],
    "answer": 2,
    "translation": "Amago Tsunehisaにとってますますすることは困難でした。",
    "explanation": "文脈から「ますます」を意味する more and more が正解です。",
    "optionTranslations": [
      "泳ぐ",
      "起きる",
      "ますます",
      "～を考える、思いつく"
    ]
  },
  {
    "id": 185,
    "type": "sentence",
    "text": "It was difficult for Toyotomi Hideyoshi to (    ).",
    "options": [
      "agree with",
      "run",
      "softly",
      "care about"
    ],
    "answer": 2,
    "translation": "Toyotomi Hideyoshiにとってそっと、優しくすることは困難でした。",
    "explanation": "文脈から「そっと、優しく」を意味する softly が正解です。",
    "optionTranslations": [
      "～に賛成する",
      "走る",
      "そっと、優しく",
      "気にする"
    ]
  },
  {
    "id": 186,
    "type": "conversation",
    "text": "A: Did Oda Nobunaga like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "homesick",
      "farm",
      "thirsty",
      "freely"
    ],
    "answer": 0,
    "translation": "A: Oda Nobunagaはそのホームシックのが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「ホームシックの」を意味する homesick が正解です。",
    "optionTranslations": [
      "ホームシックの",
      "農場",
      "のどがかわいた",
      "自由に"
    ]
  },
  {
    "id": 187,
    "type": "sentence",
    "text": "Ii Naomasa ordered his men to (    ).",
    "options": [
      "turn on",
      "be absent from",
      "make a speech",
      "serve"
    ],
    "answer": 1,
    "translation": "Ii Naomasaは部下たちに～を欠席するするよう命じました。",
    "explanation": "文脈から「～を欠席する」を意味する be absent from が正解です。",
    "optionTranslations": [
      "(電気などを)つける",
      "～を欠席する",
      "スピーチをする",
      "仕える"
    ]
  },
  {
    "id": 188,
    "type": "sentence",
    "text": "Otani Yoshitsugu wanted to (    ) his enemies.",
    "options": [
      "something to do",
      "come",
      "say",
      "become"
    ],
    "answer": 1,
    "translation": "Otani Yoshitsuguは敵を来るしたかった。",
    "explanation": "文脈から「来る」を意味する come が正解です。",
    "optionTranslations": [
      "何かすべきことがある",
      "来る",
      "言う",
      "～になる"
    ]
  },
  {
    "id": 189,
    "type": "conversation",
    "text": "A: Why did Kato Yoshiaki (    )?\nB: Because it was necessary.",
    "options": [
      "get down",
      "knock",
      "become good friends",
      "hear of"
    ],
    "answer": 2,
    "translation": "A: なぜKato Yoshiakiは親友になるしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「親友になる」を意味する become good friends が正解です。",
    "optionTranslations": [
      "下げる、降りる",
      "ノックする",
      "親友になる",
      "～について聞く"
    ]
  },
  {
    "id": 190,
    "type": "sentence",
    "text": "Asakura Yoshikage was a very (    ) person.",
    "options": [
      "famous",
      "have to",
      "want to do",
      "clean"
    ],
    "answer": 3,
    "translation": "Asakura Yoshikageはとても清潔な、きれいな人物でした。",
    "explanation": "文脈から「清潔な、きれいな」を意味する clean が正解です。",
    "optionTranslations": [
      "有名な",
      "～しなくてはいけない",
      "～したい",
      "清潔な、きれいな"
    ]
  },
  {
    "id": 191,
    "type": "sentence",
    "text": "The battle at Sekigahara was (    ).",
    "options": [
      "enjoyable",
      "smart",
      "long",
      "dear"
    ],
    "answer": 0,
    "translation": "関ヶ原の戦いは楽しいものでした。",
    "explanation": "文脈から「楽しい」を意味する enjoyable が正解です。",
    "optionTranslations": [
      "楽しい",
      "賢い",
      "長い",
      "親愛な、いとしい"
    ]
  },
  {
    "id": 192,
    "type": "conversation",
    "text": "A: What did Tokugawa Ieyasu have?\nB: He had a great (    ).",
    "options": [
      "morning",
      "ceiling",
      "age",
      "camera"
    ],
    "answer": 1,
    "translation": "A: Tokugawa Ieyasuは何を持っていましたか？\nB: 彼は素晴らしい天井を持っていました。",
    "explanation": "文脈から「天井」を意味する ceiling が正解です。",
    "optionTranslations": [
      "朝",
      "天井",
      "年",
      "カメラ"
    ]
  },
  {
    "id": 193,
    "type": "conversation",
    "text": "A: What did Hosokawa Tadaoki have?\nB: He had a great (    ).",
    "options": [
      "finger",
      "something",
      "meeting",
      "father"
    ],
    "answer": 3,
    "translation": "A: Hosokawa Tadaokiは何を持っていましたか？\nB: 彼は素晴らしい父を持っていました。",
    "explanation": "文脈から「父」を意味する father が正解です。",
    "optionTranslations": [
      "指",
      "何か",
      "会議",
      "父"
    ]
  },
  {
    "id": 194,
    "type": "conversation",
    "text": "A: Did Maeda Toshiie (    ) the battle?\nB: Yes, of course.",
    "options": [
      "drink",
      "look like",
      "keep doing",
      "depend on"
    ],
    "answer": 0,
    "translation": "A: Maeda Toshiieはその戦いを飲むしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「飲む」を意味する drink が正解です。",
    "optionTranslations": [
      "飲む",
      "～に似ている",
      "～し続ける",
      "～を頼る"
    ]
  },
  {
    "id": 195,
    "type": "sentence",
    "text": "Kobayakawa Hideaki was a very (    ) person.",
    "options": [
      "bright",
      "shorter",
      "few",
      "not have to do"
    ],
    "answer": 0,
    "translation": "Kobayakawa Hideakiはとても明るい人物でした。",
    "explanation": "文脈から「明るい」を意味する bright が正解です。",
    "optionTranslations": [
      "明るい",
      "より短い",
      "ほとんどない",
      "～しなくてよい"
    ]
  },
  {
    "id": 196,
    "type": "sentence",
    "text": "Date Masamune used a special (    ) in the war.",
    "options": [
      "suit",
      "make A of B",
      "part-time",
      "trouble"
    ],
    "answer": 0,
    "translation": "Date Masamuneは戦争で特別なスーツを使いました。",
    "explanation": "文脈から「スーツ」を意味する suit が正解です。",
    "optionTranslations": [
      "スーツ",
      "BからAを作る(材料)",
      "非常勤の",
      "トラブル、問題"
    ]
  },
  {
    "id": 197,
    "type": "conversation",
    "text": "A: Did Takenaka Hanbei (    ) the battle?\nB: Yes, of course.",
    "options": [
      "arrive at",
      "marry",
      "take part in",
      "busily"
    ],
    "answer": 0,
    "translation": "A: Takenaka Hanbeiはその戦いを～に到着するしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「～に到着する」を意味する arrive at が正解です。",
    "optionTranslations": [
      "～に到着する",
      "結婚する",
      "～に参加する",
      "忙しく"
    ]
  },
  {
    "id": 198,
    "type": "sentence",
    "text": "Honda Tadakatsu built a very large (    ).",
    "options": [
      "advice",
      "grandfather",
      "how many times",
      "environment"
    ],
    "answer": 1,
    "translation": "Honda Tadakatsuはとても大きな祖父を建てました。",
    "explanation": "文脈から「祖父」を意味する grandfather が正解です。",
    "optionTranslations": [
      "アドバイス、助言",
      "祖父",
      "何回",
      "環境"
    ]
  },
  {
    "id": 199,
    "type": "conversation",
    "text": "A: Did Uesugi Kenshin like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "example",
      "public",
      "a pair of",
      "however"
    ],
    "answer": 3,
    "translation": "A: Uesugi Kenshinはそのしかしが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「しかし」を意味する however が正解です。",
    "optionTranslations": [
      "例",
      "公",
      "1組の～",
      "しかし"
    ]
  },
  {
    "id": 200,
    "type": "conversation",
    "text": "A: Why did Mori Ranmaru (    )?\nB: Because it was necessary.",
    "options": [
      "wish",
      "wake up",
      "hold",
      "take a picture"
    ],
    "answer": 1,
    "translation": "A: なぜMori Ranmaruは目が覚めるしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「目が覚める」を意味する wake up が正解です。",
    "optionTranslations": [
      "願う",
      "目が覚める",
      "（手に）持つ",
      "写真を撮る"
    ]
  },
  {
    "id": 201,
    "type": "sentence",
    "text": "The battle at Sekigahara was (    ).",
    "options": [
      "better",
      "comfortable",
      "great",
      "be happy to do"
    ],
    "answer": 3,
    "translation": "関ヶ原の戦いは～してうれしいものでした。",
    "explanation": "文脈から「～してうれしい」を意味する be happy to do が正解です。",
    "optionTranslations": [
      "より良い",
      "快適な",
      "素晴らしい",
      "～してうれしい"
    ]
  },
  {
    "id": 202,
    "type": "sentence",
    "text": "Amago Tsunehisa built a very large (    ).",
    "options": [
      "firework",
      "Spanish",
      "human",
      "meal"
    ],
    "answer": 2,
    "translation": "Amago Tsunehisaはとても大きな人間を建てました。",
    "explanation": "文脈から「人間」を意味する human が正解です。",
    "optionTranslations": [
      "花火",
      "スペイン人、スペイン語",
      "人間",
      "食事"
    ]
  },
  {
    "id": 203,
    "type": "sentence",
    "text": "The most important thing for Otani Yoshitsugu was his (    ).",
    "options": [
      "for free",
      "gentleman",
      "department store",
      "chair"
    ],
    "answer": 0,
    "translation": "Otani Yoshitsuguにとって最も重要なものは彼の無料ででした。",
    "explanation": "文脈から「無料で」を意味する for free が正解です。",
    "optionTranslations": [
      "無料で",
      "男性、紳士",
      "デパート",
      "椅子"
    ]
  },
  {
    "id": 204,
    "type": "conversation",
    "text": "A: What did Todo Takatora have?\nB: He had a great (    ).",
    "options": [
      "storm",
      "be sold out",
      "else",
      "discount"
    ],
    "answer": 1,
    "translation": "A: Todo Takatoraは何を持っていましたか？\nB: 彼は素晴らしい売り切れを持っていました。",
    "explanation": "文脈から「売り切れ」を意味する be sold out が正解です。",
    "optionTranslations": [
      "嵐",
      "売り切れ",
      "他に",
      "割引き"
    ]
  },
  {
    "id": 205,
    "type": "sentence",
    "text": "The most important thing for Saito Dosan was his (    ).",
    "options": [
      "meat",
      "war",
      "badminton",
      "Olympic"
    ],
    "answer": 0,
    "translation": "Saito Dosanにとって最も重要なものは彼の肉でした。",
    "explanation": "文脈から「肉」を意味する meat が正解です。",
    "optionTranslations": [
      "肉",
      "戦争",
      "バドミントン",
      "オリンピック"
    ]
  },
  {
    "id": 206,
    "type": "sentence",
    "text": "It was difficult for Hosokawa Tadaoki to (    ).",
    "options": [
      "forget",
      "call",
      "smell",
      "win"
    ],
    "answer": 0,
    "translation": "Hosokawa Tadaokiにとって忘れるすることは困難でした。",
    "explanation": "文脈から「忘れる」を意味する forget が正解です。",
    "optionTranslations": [
      "忘れる",
      "呼ぶ、電話する",
      "臭いがする",
      "勝つ"
    ]
  },
  {
    "id": 207,
    "type": "sentence",
    "text": "Uesugi Kagekatsu built a very large (    ).",
    "options": [
      "salesclerk",
      "spoon",
      "knife",
      "gas station"
    ],
    "answer": 2,
    "translation": "Uesugi Kagekatsuはとても大きなナイフを建てました。",
    "explanation": "文脈から「ナイフ」を意味する knife が正解です。",
    "optionTranslations": [
      "店員",
      "スプーン",
      "ナイフ",
      "ガソリンスタンド"
    ]
  },
  {
    "id": 208,
    "type": "conversation",
    "text": "A: Did Tokugawa Ieyasu (    ) the battle?\nB: Yes, of course.",
    "options": [
      "buy",
      "serve",
      "sorry",
      "invite"
    ],
    "answer": 2,
    "translation": "A: Tokugawa Ieyasuはその戦いをすまなく思うしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「すまなく思う」を意味する sorry が正解です。",
    "optionTranslations": [
      "買う",
      "仕える",
      "すまなく思う",
      "招待する"
    ]
  },
  {
    "id": 209,
    "type": "sentence",
    "text": "Hojo Ujiyasu built a very large (    ).",
    "options": [
      "British",
      "after work",
      "captain",
      "rocket"
    ],
    "answer": 3,
    "translation": "Hojo Ujiyasuはとても大きなロケットを建てました。",
    "explanation": "文脈から「ロケット」を意味する rocket が正解です。",
    "optionTranslations": [
      "イギリス人",
      "仕事の後で",
      "キャプテン、船長",
      "ロケット"
    ]
  },
  {
    "id": 210,
    "type": "sentence",
    "text": "The most important thing for Sanada Masayuki was his (    ).",
    "options": [
      "also",
      "child",
      "skill",
      "book"
    ],
    "answer": 3,
    "translation": "Sanada Masayukiにとって最も重要なものは彼の本でした。",
    "explanation": "文脈から「本」を意味する book が正解です。",
    "optionTranslations": [
      "～もまた",
      "子供",
      "スキル、技術",
      "本"
    ]
  },
  {
    "id": 211,
    "type": "conversation",
    "text": "A: Did Todo Takatora like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "on the radio",
      "once",
      "station",
      "meal"
    ],
    "answer": 2,
    "translation": "A: Todo Takatoraはその駅が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「駅」を意味する station が正解です。",
    "optionTranslations": [
      "ラジオで",
      "一度、かつて",
      "駅",
      "食事"
    ]
  },
  {
    "id": 212,
    "type": "conversation",
    "text": "A: How was Kato Yoshiaki?\nB: He was really (    ).",
    "options": [
      "huge",
      "big",
      "small",
      "excellent"
    ],
    "answer": 3,
    "translation": "A: Kato Yoshiakiはどうでしたか？\nB: 彼は本当に素晴らしいでした。",
    "explanation": "文脈から「素晴らしい」を意味する excellent が正解です。",
    "optionTranslations": [
      "大きい",
      "大きい",
      "小さい",
      "素晴らしい"
    ]
  },
  {
    "id": 213,
    "type": "sentence",
    "text": "Chosokabe Motochika used a special (    ) in the war.",
    "options": [
      "town",
      "noon",
      "ago",
      "age"
    ],
    "answer": 0,
    "translation": "Chosokabe Motochikaは戦争で特別な街を使いました。",
    "explanation": "文脈から「街」を意味する town が正解です。",
    "optionTranslations": [
      "街",
      "正午",
      "～前",
      "年"
    ]
  },
  {
    "id": 214,
    "type": "sentence",
    "text": "Tachibana Muneshige used a special (    ) in the war.",
    "options": [
      "both A and B",
      "above",
      "floor",
      "owner"
    ],
    "answer": 0,
    "translation": "Tachibana Muneshigeは戦争で特別なAとBの両方を使いました。",
    "explanation": "文脈から「AとBの両方」を意味する both A and B が正解です。",
    "optionTranslations": [
      "AとBの両方",
      "上の方に",
      "床",
      "所有者、オーナー"
    ]
  },
  {
    "id": 215,
    "type": "sentence",
    "text": "Mori Motonari ordered his men to (    ).",
    "options": [
      "thank",
      "hear",
      "lend",
      "different"
    ],
    "answer": 1,
    "translation": "Mori Motonariは部下たちに聞こえるするよう命じました。",
    "explanation": "文脈から「聞こえる」を意味する hear が正解です。",
    "optionTranslations": [
      "感謝する",
      "聞こえる",
      "貸す",
      "異なる"
    ]
  },
  {
    "id": 216,
    "type": "conversation",
    "text": "A: Why did Honda Tadakatsu (    )?\nB: Because it was necessary.",
    "options": [
      "decide to do",
      "wet",
      "be covered with",
      "sleep"
    ],
    "answer": 0,
    "translation": "A: なぜHonda Tadakatsuは～する決心をするしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「～する決心をする」を意味する decide to do が正解です。",
    "optionTranslations": [
      "～する決心をする",
      "濡れている",
      "～でおおわれている",
      "眠る"
    ]
  },
  {
    "id": 217,
    "type": "sentence",
    "text": "Chosokabe Motochika used a special (    ) in the war.",
    "options": [
      "doughnut",
      "platform",
      "queen",
      "knives"
    ],
    "answer": 3,
    "translation": "Chosokabe Motochikaは戦争で特別なナイフ（複数形）を使いました。",
    "explanation": "文脈から「ナイフ（複数形）」を意味する knives が正解です。",
    "optionTranslations": [
      "ドーナッツ",
      "プラットフォーム",
      "女王",
      "ナイフ（複数形）"
    ]
  },
  {
    "id": 218,
    "type": "sentence",
    "text": "It was difficult for Akechi Mitsuhide to (    ).",
    "options": [
      "need to do",
      "take off",
      "finish",
      "raise"
    ],
    "answer": 3,
    "translation": "Akechi Mitsuhideにとって（手などを）上げるすることは困難でした。",
    "explanation": "文脈から「（手などを）上げる」を意味する raise が正解です。",
    "optionTranslations": [
      "～する必要がある",
      "脱ぐ、離陸する",
      "終わる、終える",
      "（手などを）上げる"
    ]
  },
  {
    "id": 219,
    "type": "sentence",
    "text": "Oda Nobunaga wanted to (    ) his enemies.",
    "options": [
      "share",
      "begin",
      "take care of",
      "watch"
    ],
    "answer": 0,
    "translation": "Oda Nobunagaは敵をシェアする、共有するしたかった。",
    "explanation": "文脈から「シェアする、共有する」を意味する share が正解です。",
    "optionTranslations": [
      "シェアする、共有する",
      "始める、始まる",
      "～の世話をする",
      "（じっと）見る"
    ]
  },
  {
    "id": 220,
    "type": "conversation",
    "text": "A: Did Kuroda Kanbei (    ) the battle?\nB: Yes, of course.",
    "options": [
      "scared",
      "get better",
      "camp",
      "hit"
    ],
    "answer": 3,
    "translation": "A: Kuroda Kanbeiはその戦いを打つしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「打つ」を意味する hit が正解です。",
    "optionTranslations": [
      "怖がる",
      "良くなる",
      "キャンプをする",
      "打つ"
    ]
  },
  {
    "id": 221,
    "type": "sentence",
    "text": "The most important thing for Kuroda Kanbei was his (    ).",
    "options": [
      "midnight",
      "mind",
      "oil",
      "coat"
    ],
    "answer": 0,
    "translation": "Kuroda Kanbeiにとって最も重要なものは彼の夜中でした。",
    "explanation": "文脈から「夜中」を意味する midnight が正解です。",
    "optionTranslations": [
      "夜中",
      "精神",
      "油",
      "コート"
    ]
  },
  {
    "id": 222,
    "type": "sentence",
    "text": "Maeda Toshiie wanted to (    ) his enemies.",
    "options": [
      "reach",
      "get down",
      "break one's promise",
      "leave for"
    ],
    "answer": 1,
    "translation": "Maeda Toshiieは敵を下げる、降りるしたかった。",
    "explanation": "文脈から「下げる、降りる」を意味する get down が正解です。",
    "optionTranslations": [
      "届く",
      "下げる、降りる",
      "～の約束を破る",
      "～に向けて出発する"
    ]
  },
  {
    "id": 223,
    "type": "sentence",
    "text": "The most important thing for Takeda Shingen was his (    ).",
    "options": [
      "face",
      "locker",
      "field",
      "sometimes"
    ],
    "answer": 3,
    "translation": "Takeda Shingenにとって最も重要なものは彼の時々でした。",
    "explanation": "文脈から「時々」を意味する sometimes が正解です。",
    "optionTranslations": [
      "顔",
      "ロッカー",
      "野原",
      "時々"
    ]
  },
  {
    "id": 224,
    "type": "conversation",
    "text": "A: What did Ii Naomasa have?\nB: He had a great (    ).",
    "options": [
      "waiter",
      "a little",
      "bakery",
      "center"
    ],
    "answer": 0,
    "translation": "A: Ii Naomasaは何を持っていましたか？\nB: 彼は素晴らしいウェイターを持っていました。",
    "explanation": "文脈から「ウェイター」を意味する waiter が正解です。",
    "optionTranslations": [
      "ウェイター",
      "少し",
      "パン屋",
      "中央"
    ]
  },
  {
    "id": 225,
    "type": "sentence",
    "text": "Uesugi Kagekatsu built a very large (    ).",
    "options": [
      "a piece of",
      "performance",
      "tournament",
      "just"
    ],
    "answer": 1,
    "translation": "Uesugi Kagekatsuはとても大きなパフォーマンス、演技を建てました。",
    "explanation": "文脈から「パフォーマンス、演技」を意味する performance が正解です。",
    "optionTranslations": [
      "1片の～",
      "パフォーマンス、演技",
      "トーナメント",
      "ただ、まさに"
    ]
  },
  {
    "id": 226,
    "type": "sentence",
    "text": "Kuroda Kanbei built a very large (    ).",
    "options": [
      "clear",
      "across",
      "next to",
      "rest"
    ],
    "answer": 0,
    "translation": "Kuroda Kanbeiはとても大きな明らかな、透明な、晴れを建てました。",
    "explanation": "文脈から「明らかな、透明な、晴れ」を意味する clear が正解です。",
    "optionTranslations": [
      "明らかな、透明な、晴れ",
      "横切って",
      "～の隣、次",
      "休息、休憩"
    ]
  },
  {
    "id": 227,
    "type": "conversation",
    "text": "A: What did Takenaka Hanbei have?\nB: He had a great (    ).",
    "options": [
      "steak",
      "shrine",
      "speed",
      "like"
    ],
    "answer": 1,
    "translation": "A: Takenaka Hanbeiは何を持っていましたか？\nB: 彼は素晴らしい神社を持っていました。",
    "explanation": "文脈から「神社」を意味する shrine が正解です。",
    "optionTranslations": [
      "ステーキ",
      "神社",
      "スピード",
      "好き"
    ]
  },
  {
    "id": 228,
    "type": "sentence",
    "text": "Honda Tadakatsu built a very large (    ).",
    "options": [
      "anywhere",
      "bike",
      "it",
      "upstairs"
    ],
    "answer": 2,
    "translation": "Honda Tadakatsuはとても大きなそれを建てました。",
    "explanation": "文脈から「それ」を意味する it が正解です。",
    "optionTranslations": [
      "どこにも",
      "自転車",
      "それ",
      "上階の"
    ]
  },
  {
    "id": 229,
    "type": "sentence",
    "text": "Naoe Kanetsugu wanted to (    ) his enemies.",
    "options": [
      "laugh at",
      "be popular with A",
      "go out (for)",
      "need to do"
    ],
    "answer": 0,
    "translation": "Naoe Kanetsuguは敵を～を笑うしたかった。",
    "explanation": "文脈から「～を笑う」を意味する laugh at が正解です。",
    "optionTranslations": [
      "～を笑う",
      "Aに人気がある",
      "でかける",
      "～する必要がある"
    ]
  },
  {
    "id": 230,
    "type": "sentence",
    "text": "The most important thing for Gotou Matabei was his (    ).",
    "options": [
      "out",
      "gym",
      "very",
      "hole"
    ],
    "answer": 0,
    "translation": "Gotou Matabeiにとって最も重要なものは彼の外へでした。",
    "explanation": "文脈から「外へ」を意味する out が正解です。",
    "optionTranslations": [
      "外へ",
      "体育館、ジム",
      "とても",
      "穴"
    ]
  },
  {
    "id": 231,
    "type": "sentence",
    "text": "Akechi Mitsuhide ordered his men to (    ).",
    "options": [
      "make friends",
      "cost",
      "hurt",
      "popular"
    ],
    "answer": 1,
    "translation": "Akechi Mitsuhideは部下たちに費用がかかるするよう命じました。",
    "explanation": "文脈から「費用がかかる」を意味する cost が正解です。",
    "optionTranslations": [
      "友達を作る",
      "費用がかかる",
      "傷つける",
      "人気のある"
    ]
  },
  {
    "id": 232,
    "type": "sentence",
    "text": "The most important thing for Imagawa Yoshimoto was his (    ).",
    "options": [
      "any",
      "oil",
      "in the future",
      "tournament"
    ],
    "answer": 2,
    "translation": "Imagawa Yoshimotoにとって最も重要なものは彼の将来的に、将来でした。",
    "explanation": "文脈から「将来的に、将来」を意味する in the future が正解です。",
    "optionTranslations": [
      "いずれの",
      "油",
      "将来的に、将来",
      "トーナメント"
    ]
  },
  {
    "id": 233,
    "type": "conversation",
    "text": "A: Did Oda Nobunaga like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "something",
      "hair",
      "female",
      "church"
    ],
    "answer": 3,
    "translation": "A: Oda Nobunagaはその教会が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「教会」を意味する church が正解です。",
    "optionTranslations": [
      "何か",
      "髪の毛",
      "女性",
      "教会"
    ]
  },
  {
    "id": 234,
    "type": "conversation",
    "text": "A: Did Shimazu Yoshihiro like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "athlete",
      "it",
      "a slice of",
      "female"
    ],
    "answer": 3,
    "translation": "A: Shimazu Yoshihiroはその女性が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「女性」を意味する female が正解です。",
    "optionTranslations": [
      "運動選手",
      "それ",
      "1切れの～",
      "女性"
    ]
  },
  {
    "id": 235,
    "type": "sentence",
    "text": "Katakura Kojuro used a special (    ) in the war.",
    "options": [
      "pond",
      "action",
      "bought",
      "pie"
    ],
    "answer": 0,
    "translation": "Katakura Kojuroは戦争で特別な池を使いました。",
    "explanation": "文脈から「池」を意味する pond が正解です。",
    "optionTranslations": [
      "池",
      "アクション、行動",
      "買った（buyの過去形）",
      "パイ"
    ]
  },
  {
    "id": 236,
    "type": "conversation",
    "text": "A: Did Imagawa Yoshimoto (    ) the battle?\nB: Yes, of course.",
    "options": [
      "one of",
      "take a look at",
      "depend on",
      "get a good grade (on)"
    ],
    "answer": 0,
    "translation": "A: Imagawa Yoshimotoはその戦いを～の1つしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「～の1つ」を意味する one of が正解です。",
    "optionTranslations": [
      "～の1つ",
      "～を見る",
      "～を頼る",
      "良い成績をとる"
    ]
  },
  {
    "id": 237,
    "type": "conversation",
    "text": "A: Did Amago Tsunehisa like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "knee",
      "pizza",
      "sound",
      "island"
    ],
    "answer": 2,
    "translation": "A: Amago Tsunehisaはその音が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「音」を意味する sound が正解です。",
    "optionTranslations": [
      "ひざ",
      "ピザ",
      "音",
      "島"
    ]
  },
  {
    "id": 238,
    "type": "sentence",
    "text": "Uesugi Kagekatsu wanted to (    ) his enemies.",
    "options": [
      "finish",
      "surprise",
      "fail",
      "look"
    ],
    "answer": 0,
    "translation": "Uesugi Kagekatsuは敵を終わる、終えるしたかった。",
    "explanation": "文脈から「終わる、終える」を意味する finish が正解です。",
    "optionTranslations": [
      "終わる、終える",
      "驚かせる",
      "失敗する",
      "見る"
    ]
  },
  {
    "id": 239,
    "type": "conversation",
    "text": "A: Why did Gotou Matabei (    )?\nB: Because it was necessary.",
    "options": [
      "be different from",
      "feed",
      "dry",
      "make friends"
    ],
    "answer": 2,
    "translation": "A: なぜGotou Matabeiは乾いているしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「乾いている」を意味する dry が正解です。",
    "optionTranslations": [
      "～と異なる",
      "エサを与える",
      "乾いている",
      "友達を作る"
    ]
  },
  {
    "id": 240,
    "type": "conversation",
    "text": "A: What did Katakura Kojuro have?\nB: He had a great (    ).",
    "options": [
      "which",
      "experience",
      "expert",
      "chair"
    ],
    "answer": 1,
    "translation": "A: Katakura Kojuroは何を持っていましたか？\nB: 彼は素晴らしい経験を持っていました。",
    "explanation": "文脈から「経験」を意味する experience が正解です。",
    "optionTranslations": [
      "どっち",
      "経験",
      "専門家",
      "椅子"
    ]
  },
  {
    "id": 241,
    "type": "conversation",
    "text": "A: Did Takenaka Hanbei like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "ago",
      "bottle",
      "especially",
      "upon"
    ],
    "answer": 2,
    "translation": "A: Takenaka Hanbeiはその特にが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「特に」を意味する especially が正解です。",
    "optionTranslations": [
      "～前",
      "ボトル、びん",
      "特に",
      "～の上に"
    ]
  },
  {
    "id": 242,
    "type": "sentence",
    "text": "Date Masamune built a very large (    ).",
    "options": [
      "train",
      "between A and B",
      "along",
      "sight"
    ],
    "answer": 1,
    "translation": "Date Masamuneはとても大きなAとBの間を建てました。",
    "explanation": "文脈から「AとBの間」を意味する between A and B が正解です。",
    "optionTranslations": [
      "電車",
      "AとBの間",
      "～に沿って",
      "眺め"
    ]
  },
  {
    "id": 243,
    "type": "sentence",
    "text": "Toyotomi Hideyoshi ordered his men to (    ).",
    "options": [
      "set",
      "forget to do",
      "wet",
      "disappear"
    ],
    "answer": 0,
    "translation": "Toyotomi Hideyoshiは部下たちに設置するするよう命じました。",
    "explanation": "文脈から「設置する」を意味する set が正解です。",
    "optionTranslations": [
      "設置する",
      "～するのを忘れる",
      "濡れている",
      "消える、姿を消す"
    ]
  },
  {
    "id": 244,
    "type": "conversation",
    "text": "A: What did Sanada Masayuki have?\nB: He had a great (    ).",
    "options": [
      "umbrella",
      "person",
      "mushroom",
      "top"
    ],
    "answer": 1,
    "translation": "A: Sanada Masayukiは何を持っていましたか？\nB: 彼は素晴らしい人を持っていました。",
    "explanation": "文脈から「人」を意味する person が正解です。",
    "optionTranslations": [
      "傘",
      "人",
      "マッシュルーム、きのこ",
      "トップ、頂上"
    ]
  },
  {
    "id": 245,
    "type": "conversation",
    "text": "A: What did Kuroda Kanbei have?\nB: He had a great (    ).",
    "options": [
      "group",
      "shell",
      "street",
      "everywhere"
    ],
    "answer": 0,
    "translation": "A: Kuroda Kanbeiは何を持っていましたか？\nB: 彼は素晴らしいグループを持っていました。",
    "explanation": "文脈から「グループ」を意味する group が正解です。",
    "optionTranslations": [
      "グループ",
      "貝",
      "道路",
      "どこでも"
    ]
  },
  {
    "id": 246,
    "type": "conversation",
    "text": "A: Why did Kato Yoshiaki (    )?\nB: Because it was necessary.",
    "options": [
      "be in the hospital",
      "call",
      "receive a prize",
      "shine"
    ],
    "answer": 0,
    "translation": "A: なぜKato Yoshiakiは入院しているしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「入院している」を意味する be in the hospital が正解です。",
    "optionTranslations": [
      "入院している",
      "呼ぶ、電話する",
      "賞品を受け取る",
      "輝く"
    ]
  },
  {
    "id": 247,
    "type": "conversation",
    "text": "A: Did Tachibana Muneshige like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "be sold out",
      "sentence",
      "radio",
      "up"
    ],
    "answer": 1,
    "translation": "A: Tachibana Muneshigeはその文、文章が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「文、文章」を意味する sentence が正解です。",
    "optionTranslations": [
      "売り切れ",
      "文、文章",
      "ラジオ",
      "上に"
    ]
  },
  {
    "id": 248,
    "type": "sentence",
    "text": "The most important thing for Oda Nobunaga was his (    ).",
    "options": [
      "snack",
      "anything else",
      "price",
      "place"
    ],
    "answer": 0,
    "translation": "Oda Nobunagaにとって最も重要なものは彼のおやつ、スナックでした。",
    "explanation": "文脈から「おやつ、スナック」を意味する snack が正解です。",
    "optionTranslations": [
      "おやつ、スナック",
      "他に何か",
      "価格、値段",
      "場所"
    ]
  },
  {
    "id": 249,
    "type": "conversation",
    "text": "A: What did Mori Ranmaru have?\nB: He had a great (    ).",
    "options": [
      "by oneself",
      "furniture",
      "grade",
      "hallway"
    ],
    "answer": 3,
    "translation": "A: Mori Ranmaruは何を持っていましたか？\nB: 彼は素晴らしい廊下を持っていました。",
    "explanation": "文脈から「廊下」を意味する hallway が正解です。",
    "optionTranslations": [
      "自分で",
      "家具",
      "級、成績、学年",
      "廊下"
    ]
  },
  {
    "id": 250,
    "type": "sentence",
    "text": "Shimazu Yoshihiro wanted to (    ) his enemies.",
    "options": [
      "cut",
      "lose one's way",
      "There is -",
      "control"
    ],
    "answer": 2,
    "translation": "Shimazu Yoshihiroは敵を～がある、いるしたかった。",
    "explanation": "文脈から「～がある、いる」を意味する There is - が正解です。",
    "optionTranslations": [
      "切る",
      "迷子になる",
      "～がある、いる",
      "制御する、コントロールす"
    ]
  },
  {
    "id": 251,
    "type": "conversation",
    "text": "A: How was Uesugi Kagekatsu?\nB: He was really (    ).",
    "options": [
      "wonderful",
      "such as A",
      "wide",
      "cute"
    ],
    "answer": 2,
    "translation": "A: Uesugi Kagekatsuはどうでしたか？\nB: 彼は本当に幅が広いでした。",
    "explanation": "文脈から「幅が広い」を意味する wide が正解です。",
    "optionTranslations": [
      "素晴らしい",
      "Aのような",
      "幅が広い",
      "可愛い"
    ]
  },
  {
    "id": 252,
    "type": "sentence",
    "text": "It was difficult for Kato Yoshiaki to (    ).",
    "options": [
      "ride",
      "offer",
      "send",
      "take lessons"
    ],
    "answer": 1,
    "translation": "Kato Yoshiakiにとって提案するすることは困難でした。",
    "explanation": "文脈から「提案する」を意味する offer が正解です。",
    "optionTranslations": [
      "乗る",
      "提案する",
      "送る",
      "授業を受ける"
    ]
  },
  {
    "id": 253,
    "type": "sentence",
    "text": "Ishida Mitsunari ordered his men to (    ).",
    "options": [
      "care",
      "look away",
      "build",
      "tell A to do"
    ],
    "answer": 3,
    "translation": "Ishida Mitsunariは部下たちにAに～するよう言うするよう命じました。",
    "explanation": "文脈から「Aに～するよう言う」を意味する tell A to do が正解です。",
    "optionTranslations": [
      "世話をする",
      "目をそらす、よそ見する",
      "建てる",
      "Aに～するよう言う"
    ]
  },
  {
    "id": 254,
    "type": "conversation",
    "text": "A: Did Sanada Yukimura (    ) the battle?\nB: Yes, of course.",
    "options": [
      "grow",
      "push",
      "arrive at",
      "stop -ing"
    ],
    "answer": 0,
    "translation": "A: Sanada Yukimuraはその戦いを育つしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「育つ」を意味する grow が正解です。",
    "optionTranslations": [
      "育つ",
      "押す",
      "～に到着する",
      "～するのをやめる"
    ]
  },
  {
    "id": 255,
    "type": "sentence",
    "text": "The most important thing for Maeda Toshiie was his (    ).",
    "options": [
      "what",
      "said",
      "at",
      "trouble"
    ],
    "answer": 2,
    "translation": "Maeda Toshiieにとって最も重要なものは彼の～ででした。",
    "explanation": "文脈から「～で」を意味する at が正解です。",
    "optionTranslations": [
      "何",
      "言った（sayの過去形）",
      "～で",
      "トラブル、問題"
    ]
  },
  {
    "id": 256,
    "type": "sentence",
    "text": "The most important thing for Tokugawa Ieyasu was his (    ).",
    "options": [
      "reason",
      "cloud",
      "be",
      "on the other hand"
    ],
    "answer": 0,
    "translation": "Tokugawa Ieyasuにとって最も重要なものは彼の理由でした。",
    "explanation": "文脈から「理由」を意味する reason が正解です。",
    "optionTranslations": [
      "理由",
      "雲",
      "～です（be動詞）",
      "一方"
    ]
  },
  {
    "id": 257,
    "type": "sentence",
    "text": "The battle at Sekigahara was (    ).",
    "options": [
      "difference",
      "cheap",
      "fun",
      "sad"
    ],
    "answer": 2,
    "translation": "関ヶ原の戦いは楽しいものでした。",
    "explanation": "文脈から「楽しい」を意味する fun が正解です。",
    "optionTranslations": [
      "違い",
      "安い",
      "楽しい",
      "悲しい"
    ]
  },
  {
    "id": 258,
    "type": "conversation",
    "text": "A: What did Mori Ranmaru have?\nB: He had a great (    ).",
    "options": [
      "course",
      "dish",
      "oil",
      "card"
    ],
    "answer": 1,
    "translation": "A: Mori Ranmaruは何を持っていましたか？\nB: 彼は素晴らしい皿を持っていました。",
    "explanation": "文脈から「皿」を意味する dish が正解です。",
    "optionTranslations": [
      "コース",
      "皿",
      "油",
      "カード"
    ]
  },
  {
    "id": 259,
    "type": "sentence",
    "text": "It is a (    ) story about Hosokawa Tadaoki.",
    "options": [
      "purpose",
      "yet",
      "larger",
      "careful"
    ],
    "answer": 1,
    "translation": "それはHosokawa Tadaokiについてのまだ～ない話です。",
    "explanation": "文脈から「まだ～ない」を意味する yet が正解です。",
    "optionTranslations": [
      "目的",
      "まだ～ない",
      "より大きい",
      "注意深い"
    ]
  },
  {
    "id": 260,
    "type": "sentence",
    "text": "Shimazu Yoshihiro ordered his men to (    ).",
    "options": [
      "happen",
      "oversleep",
      "have time to do",
      "play catch"
    ],
    "answer": 1,
    "translation": "Shimazu Yoshihiroは部下たちに寝坊するするよう命じました。",
    "explanation": "文脈から「寝坊する」を意味する oversleep が正解です。",
    "optionTranslations": [
      "起こる",
      "寝坊する",
      "～する時間がある",
      "キャッチボールをする"
    ]
  },
  {
    "id": 261,
    "type": "sentence",
    "text": "Shimazu Yoshihiro used a special (    ) in the war.",
    "options": [
      "curtain",
      "flight",
      "nature",
      "than"
    ],
    "answer": 3,
    "translation": "Shimazu Yoshihiroは戦争で特別な～よりを使いました。",
    "explanation": "文脈から「～より」を意味する than が正解です。",
    "optionTranslations": [
      "カーテン",
      "フライト、飛行",
      "自然",
      "～より"
    ]
  },
  {
    "id": 262,
    "type": "sentence",
    "text": "It was difficult for Sanada Yukimura to (    ).",
    "options": [
      "exciting",
      "say goodbye to",
      "care",
      "look for"
    ],
    "answer": 2,
    "translation": "Sanada Yukimuraにとって世話をするすることは困難でした。",
    "explanation": "文脈から「世話をする」を意味する care が正解です。",
    "optionTranslations": [
      "わくわくする",
      "～にさようならと言う",
      "世話をする",
      "探す"
    ]
  },
  {
    "id": 263,
    "type": "conversation",
    "text": "A: Did Amago Tsunehisa like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "island",
      "free",
      "sincerely",
      "from"
    ],
    "answer": 3,
    "translation": "A: Amago Tsunehisaはその～からが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「～から」を意味する from が正解です。",
    "optionTranslations": [
      "島",
      "自由な、無料の",
      "心から、敬具",
      "～から"
    ]
  },
  {
    "id": 264,
    "type": "sentence",
    "text": "Imagawa Yoshimoto thought that the plan was (    ).",
    "options": [
      "polite",
      "purpose",
      "important",
      "want to do"
    ],
    "answer": 0,
    "translation": "Imagawa Yoshimotoはその計画が礼儀正しいだと考えました。",
    "explanation": "文脈から「礼儀正しい」を意味する polite が正解です。",
    "optionTranslations": [
      "礼儀正しい",
      "目的",
      "重要な",
      "～したい"
    ]
  },
  {
    "id": 265,
    "type": "conversation",
    "text": "A: What did Miyoshi Nagayoshi have?\nB: He had a great (    ).",
    "options": [
      "many",
      "anywhere",
      "sincerely",
      "anytime"
    ],
    "answer": 2,
    "translation": "A: Miyoshi Nagayoshiは何を持っていましたか？\nB: 彼は素晴らしい心から、敬具を持っていました。",
    "explanation": "文脈から「心から、敬具」を意味する sincerely が正解です。",
    "optionTranslations": [
      "たくさんの",
      "どこにも",
      "心から、敬具",
      "いつでも"
    ]
  },
  {
    "id": 266,
    "type": "sentence",
    "text": "Saito Dosan built a very large (    ).",
    "options": [
      "dinner",
      "rain",
      "eraser",
      "museum"
    ],
    "answer": 3,
    "translation": "Saito Dosanはとても大きな博物館を建てました。",
    "explanation": "文脈から「博物館」を意味する museum が正解です。",
    "optionTranslations": [
      "夕食",
      "雨",
      "消しゴム",
      "博物館"
    ]
  },
  {
    "id": 267,
    "type": "sentence",
    "text": "Miyoshi Nagayoshi used a special (    ) in the war.",
    "options": [
      "dance",
      "classroom",
      "one day",
      "activity"
    ],
    "answer": 3,
    "translation": "Miyoshi Nagayoshiは戦争で特別な活動、行動を使いました。",
    "explanation": "文脈から「活動、行動」を意味する activity が正解です。",
    "optionTranslations": [
      "ダンス、踊り",
      "教室",
      "いつか、ある日",
      "活動、行動"
    ]
  },
  {
    "id": 268,
    "type": "sentence",
    "text": "It was difficult for Sanada Masayuki to (    ).",
    "options": [
      "upset",
      "be proud of",
      "act",
      "drink"
    ],
    "answer": 2,
    "translation": "Sanada Masayukiにとって行動するすることは困難でした。",
    "explanation": "文脈から「行動する」を意味する act が正解です。",
    "optionTranslations": [
      "動揺する、怒る",
      "～を誇りに思う",
      "行動する",
      "飲む"
    ]
  },
  {
    "id": 269,
    "type": "sentence",
    "text": "Imagawa Yoshimoto ordered his men to (    ).",
    "options": [
      "turn on",
      "look for",
      "wear",
      "look around"
    ],
    "answer": 3,
    "translation": "Imagawa Yoshimotoは部下たちに見回すするよう命じました。",
    "explanation": "文脈から「見回す」を意味する look around が正解です。",
    "optionTranslations": [
      "(電気などを)つける",
      "探す",
      "着ている",
      "見回す"
    ]
  },
  {
    "id": 270,
    "type": "conversation",
    "text": "A: Did Takenaka Hanbei (    ) the battle?\nB: Yes, of course.",
    "options": [
      "find",
      "become",
      "say",
      "help A (to) do"
    ],
    "answer": 3,
    "translation": "A: Takenaka Hanbeiはその戦いをAが～するのを手伝うしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「Aが～するのを手伝う」を意味する help A (to) do が正解です。",
    "optionTranslations": [
      "見つける",
      "～になる",
      "言う",
      "Aが～するのを手伝う"
    ]
  },
  {
    "id": 271,
    "type": "conversation",
    "text": "A: Did Hosokawa Tadaoki (    ) the battle?\nB: Yes, of course.",
    "options": [
      "stay",
      "enter",
      "spend",
      "go home"
    ],
    "answer": 0,
    "translation": "A: Hosokawa Tadaokiはその戦いを滞在するしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「滞在する」を意味する stay が正解です。",
    "optionTranslations": [
      "滞在する",
      "入る",
      "過ごす、お金をついやす",
      "家に帰る"
    ]
  },
  {
    "id": 272,
    "type": "sentence",
    "text": "Matsunaga Hisahide wanted to (    ) his enemies.",
    "options": [
      "look like",
      "go for a walk",
      "look at",
      "kill"
    ],
    "answer": 3,
    "translation": "Matsunaga Hisahideは敵を殺すしたかった。",
    "explanation": "文脈から「殺す」を意味する kill が正解です。",
    "optionTranslations": [
      "～に似ている",
      "散歩に行く",
      "～を見る",
      "殺す"
    ]
  },
  {
    "id": 273,
    "type": "sentence",
    "text": "Takenaka Hanbei built a very large (    ).",
    "options": [
      "hero",
      "aquarium",
      "all over the world",
      "spot"
    ],
    "answer": 3,
    "translation": "Takenaka Hanbeiはとても大きな点、地点を建てました。",
    "explanation": "文脈から「点、地点」を意味する spot が正解です。",
    "optionTranslations": [
      "ヒーロー",
      "水族館",
      "世界中で",
      "点、地点"
    ]
  },
  {
    "id": 274,
    "type": "conversation",
    "text": "A: What did Otani Yoshitsugu have?\nB: He had a great (    ).",
    "options": [
      "gram",
      "room",
      "president",
      "figure"
    ],
    "answer": 3,
    "translation": "A: Otani Yoshitsuguは何を持っていましたか？\nB: 彼は素晴らしい形、図を持っていました。",
    "explanation": "文脈から「形、図」を意味する figure が正解です。",
    "optionTranslations": [
      "グラム",
      "部屋",
      "社長、大統領",
      "形、図"
    ]
  },
  {
    "id": 275,
    "type": "conversation",
    "text": "A: Why did Naoe Kanetsugu (    )?\nB: Because it was necessary.",
    "options": [
      "take a trip (to)",
      "wear",
      "save money",
      "take off"
    ],
    "answer": 3,
    "translation": "A: なぜNaoe Kanetsuguは脱ぐ、離陸するしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「脱ぐ、離陸する」を意味する take off が正解です。",
    "optionTranslations": [
      "(～に)旅行に行く",
      "着ている",
      "貯金をする",
      "脱ぐ、離陸する"
    ]
  },
  {
    "id": 276,
    "type": "sentence",
    "text": "Chosokabe Motochika used a special (    ) in the war.",
    "options": [
      "paper",
      "in the world",
      "kilometer",
      "British"
    ],
    "answer": 3,
    "translation": "Chosokabe Motochikaは戦争で特別なイギリス人を使いました。",
    "explanation": "文脈から「イギリス人」を意味する British が正解です。",
    "optionTranslations": [
      "紙",
      "世界中で",
      "キロメートル",
      "イギリス人"
    ]
  },
  {
    "id": 277,
    "type": "sentence",
    "text": "Mori Ranmaru built a very large (    ).",
    "options": [
      "teacher",
      "sharp",
      "part",
      "whale"
    ],
    "answer": 2,
    "translation": "Mori Ranmaruはとても大きな部分、パートを建てました。",
    "explanation": "文脈から「部分、パート」を意味する part が正解です。",
    "optionTranslations": [
      "先生",
      "するどい、とがった",
      "部分、パート",
      "クジラ"
    ]
  },
  {
    "id": 278,
    "type": "conversation",
    "text": "A: Did Kuroda Kanbei like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "hundreds of",
      "a glass of",
      "horror",
      "which"
    ],
    "answer": 3,
    "translation": "A: Kuroda Kanbeiはそのどっちが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「どっち」を意味する which が正解です。",
    "optionTranslations": [
      "何百もの～",
      "コップ1杯の～",
      "ホラー",
      "どっち"
    ]
  },
  {
    "id": 279,
    "type": "sentence",
    "text": "Amago Tsunehisa ordered his men to (    ).",
    "options": [
      "try",
      "look happy",
      "fall down",
      "be born"
    ],
    "answer": 1,
    "translation": "Amago Tsunehisaは部下たちに幸せそうに見えるするよう命じました。",
    "explanation": "文脈から「幸せそうに見える」を意味する look happy が正解です。",
    "optionTranslations": [
      "試す",
      "幸せそうに見える",
      "落ちる",
      "生まれる"
    ]
  },
  {
    "id": 280,
    "type": "conversation",
    "text": "A: Did Akechi Mitsuhide (    ) the battle?\nB: Yes, of course.",
    "options": [
      "give A back to B",
      "take care of",
      "check",
      "call"
    ],
    "answer": 0,
    "translation": "A: Akechi Mitsuhideはその戦いをAをBに返すしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「AをBに返す」を意味する give A back to B が正解です。",
    "optionTranslations": [
      "AをBに返す",
      "～の世話をする",
      "確認する",
      "呼ぶ、電話する"
    ]
  },
  {
    "id": 281,
    "type": "sentence",
    "text": "Matsunaga Hisahide built a very large (    ).",
    "options": [
      "by oneself",
      "TV program",
      "way",
      "show"
    ],
    "answer": 2,
    "translation": "Matsunaga Hisahideはとても大きな方法、道を建てました。",
    "explanation": "文脈から「方法、道」を意味する way が正解です。",
    "optionTranslations": [
      "自分で",
      "テレビ番組",
      "方法、道",
      "ショー"
    ]
  },
  {
    "id": 282,
    "type": "sentence",
    "text": "Sanada Yukimura wanted to (    ) his enemies.",
    "options": [
      "give A back to B",
      "get up",
      "have a nice holiday",
      "count"
    ],
    "answer": 1,
    "translation": "Sanada Yukimuraは敵を起きるしたかった。",
    "explanation": "文脈から「起きる」を意味する get up が正解です。",
    "optionTranslations": [
      "AをBに返す",
      "起きる",
      "良い祝日を送る",
      "数える"
    ]
  },
  {
    "id": 283,
    "type": "sentence",
    "text": "Tachibana Muneshige used a special (    ) in the war.",
    "options": [
      "shoulder",
      "sheep",
      "whole",
      "hungry"
    ],
    "answer": 1,
    "translation": "Tachibana Muneshigeは戦争で特別なヒツジを使いました。",
    "explanation": "文脈から「ヒツジ」を意味する sheep が正解です。",
    "optionTranslations": [
      "肩",
      "ヒツジ",
      "全体の",
      "お腹がすいた"
    ]
  },
  {
    "id": 284,
    "type": "conversation",
    "text": "A: Did Shibata Katsuie (    ) the battle?\nB: Yes, of course.",
    "options": [
      "do one's homework",
      "collect",
      "keep in touch with A",
      "close"
    ],
    "answer": 1,
    "translation": "A: Shibata Katsuieはその戦いを集めるしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「集める」を意味する collect が正解です。",
    "optionTranslations": [
      "～の宿題をする",
      "集める",
      "Aと連絡を取り合う",
      "閉じる、閉める、閉まる"
    ]
  },
  {
    "id": 285,
    "type": "sentence",
    "text": "It is a (    ) story about Akechi Mitsuhide.",
    "options": [
      "less",
      "latest",
      "necessary",
      "difficult"
    ],
    "answer": 3,
    "translation": "それはAkechi Mitsuhideについての難しい話です。",
    "explanation": "文脈から「難しい」を意味する difficult が正解です。",
    "optionTranslations": [
      "より少ない",
      "最新の、一番遅い",
      "必要な",
      "難しい"
    ]
  },
  {
    "id": 286,
    "type": "conversation",
    "text": "A: Why did Ishida Mitsunari (    )?\nB: Because it was necessary.",
    "options": [
      "sunny",
      "come home",
      "lose",
      "come out"
    ],
    "answer": 2,
    "translation": "A: なぜIshida Mitsunariは失う、負けるしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「失う、負ける」を意味する lose が正解です。",
    "optionTranslations": [
      "晴れている",
      "家に帰ってくる",
      "失う、負ける",
      "でてくる"
    ]
  },
  {
    "id": 287,
    "type": "sentence",
    "text": "Yamanaka Shikanosuke used a special (    ) in the war.",
    "options": [
      "table",
      "hair",
      "with",
      "most of"
    ],
    "answer": 0,
    "translation": "Yamanaka Shikanosukeは戦争で特別なテーブルを使いました。",
    "explanation": "文脈から「テーブル」を意味する table が正解です。",
    "optionTranslations": [
      "テーブル",
      "髪の毛",
      "～と一緒に",
      "ほとんどの～"
    ]
  },
  {
    "id": 288,
    "type": "conversation",
    "text": "A: What did Uesugi Kagekatsu have?\nB: He had a great (    ).",
    "options": [
      "pocket",
      "guest",
      "across",
      "stop"
    ],
    "answer": 3,
    "translation": "A: Uesugi Kagekatsuは何を持っていましたか？\nB: 彼は素晴らしい停止を持っていました。",
    "explanation": "文脈から「停止」を意味する stop が正解です。",
    "optionTranslations": [
      "ポケット",
      "ゲスト、客",
      "横切って",
      "停止"
    ]
  },
  {
    "id": 289,
    "type": "sentence",
    "text": "Imagawa Yoshimoto wanted to (    ) his enemies.",
    "options": [
      "more and more",
      "follow",
      "spell",
      "be late for school"
    ],
    "answer": 3,
    "translation": "Imagawa Yoshimotoは敵を学校に遅刻するしたかった。",
    "explanation": "文脈から「学校に遅刻する」を意味する be late for school が正解です。",
    "optionTranslations": [
      "ますます",
      "ついていく",
      "スペルする、綴る",
      "学校に遅刻する"
    ]
  },
  {
    "id": 290,
    "type": "sentence",
    "text": "Chosokabe Motochika thought that the plan was (    ).",
    "options": [
      "sure",
      "loud",
      "few",
      "young"
    ],
    "answer": 0,
    "translation": "Chosokabe Motochikaはその計画が確かなだと考えました。",
    "explanation": "文脈から「確かな」を意味する sure が正解です。",
    "optionTranslations": [
      "確かな",
      "（音、声が）大きい",
      "ほとんどない",
      "若い"
    ]
  },
  {
    "id": 291,
    "type": "sentence",
    "text": "Kuroda Kanbei used a special (    ) in the war.",
    "options": [
      "scissors",
      "first of all",
      "however",
      "eye"
    ],
    "answer": 1,
    "translation": "Kuroda Kanbeiは戦争で特別な最初に、まずを使いました。",
    "explanation": "文脈から「最初に、まず」を意味する first of all が正解です。",
    "optionTranslations": [
      "はさみ",
      "最初に、まず",
      "しかし",
      "目"
    ]
  },
  {
    "id": 292,
    "type": "sentence",
    "text": "Imagawa Yoshimoto used a special (    ) in the war.",
    "options": [
      "real",
      "someone",
      "then",
      "on"
    ],
    "answer": 3,
    "translation": "Imagawa Yoshimotoは戦争で特別な～の上にを使いました。",
    "explanation": "文脈から「～の上に」を意味する on が正解です。",
    "optionTranslations": [
      "本物の、真の",
      "誰か",
      "その時",
      "～の上に"
    ]
  },
  {
    "id": 293,
    "type": "sentence",
    "text": "It was difficult for Oda Nobunaga to (    ).",
    "options": [
      "help A with B",
      "snow",
      "get to",
      "taste"
    ],
    "answer": 2,
    "translation": "Oda Nobunagaにとって～に到着するすることは困難でした。",
    "explanation": "文脈から「～に到着する」を意味する get to が正解です。",
    "optionTranslations": [
      "AのBを手伝う",
      "雪が降る",
      "～に到着する",
      "味がする"
    ]
  },
  {
    "id": 294,
    "type": "sentence",
    "text": "Yamanaka Shikanosuke built a very large (    ).",
    "options": [
      "camera",
      "later",
      "nurse",
      "male"
    ],
    "answer": 2,
    "translation": "Yamanaka Shikanosukeはとても大きな看護師を建てました。",
    "explanation": "文脈から「看護師」を意味する nurse が正解です。",
    "optionTranslations": [
      "カメラ",
      "後で",
      "看護師",
      "男性"
    ]
  },
  {
    "id": 295,
    "type": "conversation",
    "text": "A: Did Ukita Hideie like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "all the way",
      "leaf",
      "on business",
      "season"
    ],
    "answer": 3,
    "translation": "A: Ukita Hideieはその季節が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「季節」を意味する season が正解です。",
    "optionTranslations": [
      "わざわざ",
      "葉",
      "仕事で",
      "季節"
    ]
  },
  {
    "id": 296,
    "type": "sentence",
    "text": "Ishida Mitsunari wanted to (    ) his enemies.",
    "options": [
      "receive",
      "badly",
      "thank",
      "have a hard time"
    ],
    "answer": 0,
    "translation": "Ishida Mitsunariは敵を受け取るしたかった。",
    "explanation": "文脈から「受け取る」を意味する receive が正解です。",
    "optionTranslations": [
      "受け取る",
      "ひどく",
      "感謝する",
      "苦労する"
    ]
  },
  {
    "id": 297,
    "type": "sentence",
    "text": "The most important thing for Asakura Yoshikage was his (    ).",
    "options": [
      "number",
      "office",
      "from",
      "store"
    ],
    "answer": 3,
    "translation": "Asakura Yoshikageにとって最も重要なものは彼の店でした。",
    "explanation": "文脈から「店」を意味する store が正解です。",
    "optionTranslations": [
      "数字、数",
      "事務所",
      "～から",
      "店"
    ]
  },
  {
    "id": 298,
    "type": "sentence",
    "text": "Tachibana Muneshige ordered his men to (    ).",
    "options": [
      "do one's best",
      "badly",
      "start",
      "ask"
    ],
    "answer": 0,
    "translation": "Tachibana Muneshigeは部下たちに最善を尽くすするよう命じました。",
    "explanation": "文脈から「最善を尽くす」を意味する do one's best が正解です。",
    "optionTranslations": [
      "最善を尽くす",
      "ひどく",
      "始める、始まる",
      "尋ねる"
    ]
  },
  {
    "id": 299,
    "type": "sentence",
    "text": "Maeda Toshiie used a special (    ) in the war.",
    "options": [
      "the same as A",
      "snake",
      "how many times",
      "away"
    ],
    "answer": 1,
    "translation": "Maeda Toshiieは戦争で特別なヘビを使いました。",
    "explanation": "文脈から「ヘビ」を意味する snake が正解です。",
    "optionTranslations": [
      "Aと同じ",
      "ヘビ",
      "何回",
      "離れて"
    ]
  },
  {
    "id": 300,
    "type": "sentence",
    "text": "It is a (    ) story about Yamanaka Shikanosuke.",
    "options": [
      "great",
      "want A to do",
      "beautiful",
      "perfect"
    ],
    "answer": 3,
    "translation": "それはYamanaka Shikanosukeについてのかんぺきな話です。",
    "explanation": "文脈から「かんぺきな」を意味する perfect が正解です。",
    "optionTranslations": [
      "素晴らしい",
      "Aに～してほしい",
      "美しい",
      "かんぺきな"
    ]
  },
  {
    "id": 301,
    "type": "sentence",
    "text": "The most important thing for Miyoshi Nagayoshi was his (    ).",
    "options": [
      "flower",
      "tooth",
      "subject",
      "prize"
    ],
    "answer": 2,
    "translation": "Miyoshi Nagayoshiにとって最も重要なものは彼の学科でした。",
    "explanation": "文脈から「学科」を意味する subject が正解です。",
    "optionTranslations": [
      "花",
      "歯（1本）",
      "学科",
      "賞"
    ]
  },
  {
    "id": 302,
    "type": "sentence",
    "text": "The most important thing for Mori Ranmaru was his (    ).",
    "options": [
      "goal",
      "oil",
      "notice",
      "million"
    ],
    "answer": 1,
    "translation": "Mori Ranmaruにとって最も重要なものは彼の油でした。",
    "explanation": "文脈から「油」を意味する oil が正解です。",
    "optionTranslations": [
      "ゴール、目標",
      "油",
      "知らせ",
      "百万"
    ]
  },
  {
    "id": 303,
    "type": "sentence",
    "text": "Gotou Matabei wanted to (    ) his enemies.",
    "options": [
      "leave",
      "help A with B",
      "have many things to do",
      "snow"
    ],
    "answer": 0,
    "translation": "Gotou Matabeiは敵を去る、そのままにしておくしたかった。",
    "explanation": "文脈から「去る、そのままにしておく」を意味する leave が正解です。",
    "optionTranslations": [
      "去る、そのままにしておく",
      "AのBを手伝う",
      "やることがたくさんある",
      "雪が降る"
    ]
  },
  {
    "id": 304,
    "type": "sentence",
    "text": "Kuroda Kanbei used a special (    ) in the war.",
    "options": [
      "scientist",
      "for a long time",
      "environment",
      "visitor"
    ],
    "answer": 2,
    "translation": "Kuroda Kanbeiは戦争で特別な環境を使いました。",
    "explanation": "文脈から「環境」を意味する environment が正解です。",
    "optionTranslations": [
      "科学者",
      "長い間",
      "環境",
      "訪問者"
    ]
  },
  {
    "id": 305,
    "type": "sentence",
    "text": "The most important thing for Uesugi Kenshin was his (    ).",
    "options": [
      "god",
      "uniform",
      "mushroom",
      "is"
    ],
    "answer": 2,
    "translation": "Uesugi Kenshinにとって最も重要なものは彼のマッシュルーム、きのこでした。",
    "explanation": "文脈から「マッシュルーム、きのこ」を意味する mushroom が正解です。",
    "optionTranslations": [
      "神",
      "ユニフォーム、制服",
      "マッシュルーム、きのこ",
      "he/she/itのbe動詞"
    ]
  },
  {
    "id": 306,
    "type": "sentence",
    "text": "Mori Motonari built a very large (    ).",
    "options": [
      "gift",
      "less than",
      "classmate",
      "hour"
    ],
    "answer": 0,
    "translation": "Mori Motonariはとても大きな贈り物を建てました。",
    "explanation": "文脈から「贈り物」を意味する gift が正解です。",
    "optionTranslations": [
      "贈り物",
      "～未満",
      "クラスメート",
      "1時間"
    ]
  },
  {
    "id": 307,
    "type": "sentence",
    "text": "Sanada Yukimura thought that the plan was (    ).",
    "options": [
      "best",
      "be glad to do",
      "purpose",
      "serious"
    ],
    "answer": 3,
    "translation": "Sanada Yukimuraはその計画が真剣なだと考えました。",
    "explanation": "文脈から「真剣な」を意味する serious が正解です。",
    "optionTranslations": [
      "一番良い",
      "～してうれしい",
      "目的",
      "真剣な"
    ]
  },
  {
    "id": 308,
    "type": "sentence",
    "text": "The most important thing for Maeda Toshiie was his (    ).",
    "options": [
      "first of all",
      "right now",
      "million",
      "solar"
    ],
    "answer": 3,
    "translation": "Maeda Toshiieにとって最も重要なものは彼の太陽の、太陽光を利用でした。",
    "explanation": "文脈から「太陽の、太陽光を利用」を意味する solar が正解です。",
    "optionTranslations": [
      "最初に、まず",
      "今すぐ、たった今",
      "百万",
      "太陽の、太陽光を利用"
    ]
  },
  {
    "id": 309,
    "type": "sentence",
    "text": "The most important thing for Uesugi Kenshin was his (    ).",
    "options": [
      "environment",
      "business",
      "damage",
      "pool"
    ],
    "answer": 2,
    "translation": "Uesugi Kenshinにとって最も重要なものは彼のダメージ、損傷でした。",
    "explanation": "文脈から「ダメージ、損傷」を意味する damage が正解です。",
    "optionTranslations": [
      "環境",
      "ビジネス",
      "ダメージ、損傷",
      "プール"
    ]
  },
  {
    "id": 310,
    "type": "conversation",
    "text": "A: Did Imagawa Yoshimoto like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "ago",
      "dream",
      "sofa",
      "concert"
    ],
    "answer": 1,
    "translation": "A: Imagawa Yoshimotoはその夢が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「夢」を意味する dream が正解です。",
    "optionTranslations": [
      "～前",
      "夢",
      "ソファー",
      "コンサート"
    ]
  },
  {
    "id": 311,
    "type": "sentence",
    "text": "Chosokabe Motochika ordered his men to (    ).",
    "options": [
      "enter",
      "quickly",
      "arrive at",
      "exercise"
    ],
    "answer": 3,
    "translation": "Chosokabe Motochikaは部下たちに運動するするよう命じました。",
    "explanation": "文脈から「運動する」を意味する exercise が正解です。",
    "optionTranslations": [
      "入る",
      "素早く",
      "～に到着する",
      "運動する"
    ]
  },
  {
    "id": 312,
    "type": "sentence",
    "text": "Takeda Shingen built a very large (    ).",
    "options": [
      "house",
      "examination",
      "below",
      "heart"
    ],
    "answer": 2,
    "translation": "Takeda Shingenはとても大きな下にを建てました。",
    "explanation": "文脈から「下に」を意味する below が正解です。",
    "optionTranslations": [
      "家",
      "試験",
      "下に",
      "心臓"
    ]
  },
  {
    "id": 313,
    "type": "conversation",
    "text": "A: Did Mori Ranmaru like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "bakery",
      "table",
      "some",
      "pool"
    ],
    "answer": 0,
    "translation": "A: Mori Ranmaruはそのパン屋が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「パン屋」を意味する bakery が正解です。",
    "optionTranslations": [
      "パン屋",
      "テーブル",
      "いくつかの、いくらかの",
      "プール"
    ]
  },
  {
    "id": 314,
    "type": "sentence",
    "text": "Chosokabe Motochika ordered his men to (    ).",
    "options": [
      "sell",
      "take a train",
      "produce",
      "need to do"
    ],
    "answer": 3,
    "translation": "Chosokabe Motochikaは部下たちに～する必要があるするよう命じました。",
    "explanation": "文脈から「～する必要がある」を意味する need to do が正解です。",
    "optionTranslations": [
      "売る",
      "電車に乗る",
      "製造する",
      "～する必要がある"
    ]
  },
  {
    "id": 315,
    "type": "conversation",
    "text": "A: Why did Sanada Yukimura (    )?\nB: Because it was necessary.",
    "options": [
      "take",
      "ask A for help",
      "find out",
      "turn on"
    ],
    "answer": 1,
    "translation": "A: なぜSanada YukimuraはAに助けを求めるしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「Aに助けを求める」を意味する ask A for help が正解です。",
    "optionTranslations": [
      "取る",
      "Aに助けを求める",
      "見つける",
      "(電気などを)つける"
    ]
  },
  {
    "id": 316,
    "type": "sentence",
    "text": "Oda Nobunaga used a special (    ) in the war.",
    "options": [
      "e-mail",
      "neighbor",
      "chance",
      "all the way"
    ],
    "answer": 1,
    "translation": "Oda Nobunagaは戦争で特別な隣人を使いました。",
    "explanation": "文脈から「隣人」を意味する neighbor が正解です。",
    "optionTranslations": [
      "Eメール",
      "隣人",
      "チャンス、機会",
      "わざわざ"
    ]
  },
  {
    "id": 317,
    "type": "sentence",
    "text": "The most important thing for Uesugi Kagekatsu was his (    ).",
    "options": [
      "festival",
      "theater",
      "play",
      "leader"
    ],
    "answer": 0,
    "translation": "Uesugi Kagekatsuにとって最も重要なものは彼のお祭りでした。",
    "explanation": "文脈から「お祭り」を意味する festival が正解です。",
    "optionTranslations": [
      "お祭り",
      "劇場",
      "スポーツをする、楽器を",
      "リーダー"
    ]
  },
  {
    "id": 318,
    "type": "sentence",
    "text": "Asakura Yoshikage thought that the plan was (    ).",
    "options": [
      "wonderful",
      "strong",
      "kind",
      "silent"
    ],
    "answer": 1,
    "translation": "Asakura Yoshikageはその計画が強いだと考えました。",
    "explanation": "文脈から「強い」を意味する strong が正解です。",
    "optionTranslations": [
      "素晴らしい",
      "強い",
      "親切な、優しい",
      "静かな"
    ]
  },
  {
    "id": 319,
    "type": "conversation",
    "text": "A: Why did Imagawa Yoshimoto (    )?\nB: Because it was necessary.",
    "options": [
      "turn up",
      "get better",
      "near here",
      "make friends"
    ],
    "answer": 2,
    "translation": "A: なぜImagawa Yoshimotoはここの近くしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「ここの近く」を意味する near here が正解です。",
    "optionTranslations": [
      "(音などを)上げる",
      "良くなる",
      "ここの近く",
      "友達を作る"
    ]
  },
  {
    "id": 320,
    "type": "conversation",
    "text": "A: Did Honda Tadakatsu (    ) the battle?\nB: Yes, of course.",
    "options": [
      "collect",
      "slow down",
      "build",
      "fall down"
    ],
    "answer": 3,
    "translation": "A: Honda Tadakatsuはその戦いを落ちるしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「落ちる」を意味する fall down が正解です。",
    "optionTranslations": [
      "集める",
      "速度を落とす",
      "建てる",
      "落ちる"
    ]
  },
  {
    "id": 321,
    "type": "sentence",
    "text": "Todo Takatora wanted to (    ) his enemies.",
    "options": [
      "hit",
      "solve",
      "go to bed",
      "miss"
    ],
    "answer": 2,
    "translation": "Todo Takatoraは敵をベッドに入るしたかった。",
    "explanation": "文脈から「ベッドに入る」を意味する go to bed が正解です。",
    "optionTranslations": [
      "打つ",
      "解決する",
      "ベッドに入る",
      "見逃す"
    ]
  },
  {
    "id": 322,
    "type": "conversation",
    "text": "A: Did Date Masamune like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "notice",
      "once",
      "of",
      "city"
    ],
    "answer": 3,
    "translation": "A: Date Masamuneはその市が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「市」を意味する city が正解です。",
    "optionTranslations": [
      "知らせ",
      "一度、かつて",
      "～の",
      "市"
    ]
  },
  {
    "id": 323,
    "type": "sentence",
    "text": "Uesugi Kagekatsu wanted to (    ) his enemies.",
    "options": [
      "wake",
      "collect",
      "exciting",
      "change"
    ],
    "answer": 0,
    "translation": "Uesugi Kagekatsuは敵を目を覚ますしたかった。",
    "explanation": "文脈から「目を覚ます」を意味する wake が正解です。",
    "optionTranslations": [
      "目を覚ます",
      "集める",
      "わくわくする",
      "変える"
    ]
  },
  {
    "id": 324,
    "type": "sentence",
    "text": "It was difficult for Yamanaka Shikanosuke to (    ).",
    "options": [
      "exercise",
      "catch a cold",
      "be late for class",
      "move to"
    ],
    "answer": 1,
    "translation": "Yamanaka Shikanosukeにとって風邪をひくすることは困難でした。",
    "explanation": "文脈から「風邪をひく」を意味する catch a cold が正解です。",
    "optionTranslations": [
      "運動する",
      "風邪をひく",
      "授業に遅刻する",
      "～に移動する、引っ越す"
    ]
  },
  {
    "id": 325,
    "type": "sentence",
    "text": "Katakura Kojuro built a very large (    ).",
    "options": [
      "writer",
      "date",
      "a pair of",
      "astronaut"
    ],
    "answer": 0,
    "translation": "Katakura Kojuroはとても大きな作家を建てました。",
    "explanation": "文脈から「作家」を意味する writer が正解です。",
    "optionTranslations": [
      "作家",
      "日付",
      "1組の～",
      "宇宙飛行士"
    ]
  },
  {
    "id": 326,
    "type": "sentence",
    "text": "Otani Yoshitsugu wanted to (    ) his enemies.",
    "options": [
      "forget to do",
      "pass",
      "throw",
      "take A to B"
    ],
    "answer": 2,
    "translation": "Otani Yoshitsuguは敵を投げるしたかった。",
    "explanation": "文脈から「投げる」を意味する throw が正解です。",
    "optionTranslations": [
      "～するのを忘れる",
      "通過する、過ぎる",
      "投げる",
      "AをBに連れていく"
    ]
  },
  {
    "id": 327,
    "type": "conversation",
    "text": "A: Why did Takeda Shingen (    )?\nB: Because it was necessary.",
    "options": [
      "record",
      "write back",
      "have a hard time",
      "visit"
    ],
    "answer": 3,
    "translation": "A: なぜTakeda Shingenは訪れるしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「訪れる」を意味する visit が正解です。",
    "optionTranslations": [
      "記録する",
      "返事を書く",
      "苦労する",
      "訪れる"
    ]
  },
  {
    "id": 328,
    "type": "conversation",
    "text": "A: Did Chosokabe Motochika (    ) the battle?\nB: Yes, of course.",
    "options": [
      "climb",
      "be scared of",
      "go and do",
      "badly"
    ],
    "answer": 2,
    "translation": "A: Chosokabe Motochikaはその戦いを行ってやるしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「行ってやる」を意味する go and do が正解です。",
    "optionTranslations": [
      "登る",
      "～をおそれる",
      "行ってやる",
      "ひどく"
    ]
  },
  {
    "id": 329,
    "type": "sentence",
    "text": "Ii Naomasa used a special (    ) in the war.",
    "options": [
      "owner",
      "die",
      "daughter",
      "game"
    ],
    "answer": 2,
    "translation": "Ii Naomasaは戦争で特別な娘を使いました。",
    "explanation": "文脈から「娘」を意味する daughter が正解です。",
    "optionTranslations": [
      "所有者、オーナー",
      "死ぬ",
      "娘",
      "ゲーム"
    ]
  },
  {
    "id": 330,
    "type": "conversation",
    "text": "A: What did Ukita Hideie have?\nB: He had a great (    ).",
    "options": [
      "how to do",
      "with",
      "as usual",
      "entrance"
    ],
    "answer": 0,
    "translation": "A: Ukita Hideieは何を持っていましたか？\nB: 彼は素晴らしい～の仕方を持っていました。",
    "explanation": "文脈から「～の仕方」を意味する how to do が正解です。",
    "optionTranslations": [
      "～の仕方",
      "～と一緒に",
      "いつも通り",
      "入口"
    ]
  },
  {
    "id": 331,
    "type": "sentence",
    "text": "Amago Tsunehisa built a very large (    ).",
    "options": [
      "human",
      "dinner",
      "while",
      "and"
    ],
    "answer": 1,
    "translation": "Amago Tsunehisaはとても大きな夕食を建てました。",
    "explanation": "文脈から「夕食」を意味する dinner が正解です。",
    "optionTranslations": [
      "人間",
      "夕食",
      "～する間",
      "そして、～と"
    ]
  },
  {
    "id": 332,
    "type": "sentence",
    "text": "Kuroda Kanbei ordered his men to (    ).",
    "options": [
      "enjoy",
      "protect",
      "run",
      "ride"
    ],
    "answer": 2,
    "translation": "Kuroda Kanbeiは部下たちに走るするよう命じました。",
    "explanation": "文脈から「走る」を意味する run が正解です。",
    "optionTranslations": [
      "楽しむ",
      "守る、保護する",
      "走る",
      "乗る"
    ]
  },
  {
    "id": 333,
    "type": "sentence",
    "text": "Yamanaka Shikanosuke ordered his men to (    ).",
    "options": [
      "cross",
      "plan to do",
      "cloudy",
      "lay"
    ],
    "answer": 1,
    "translation": "Yamanaka Shikanosukeは部下たちに～する予定があるするよう命じました。",
    "explanation": "文脈から「～する予定がある」を意味する plan to do が正解です。",
    "optionTranslations": [
      "交差する",
      "～する予定がある",
      "曇っている",
      "横たえる"
    ]
  },
  {
    "id": 334,
    "type": "conversation",
    "text": "A: Did Shimazu Yoshihiro (    ) the battle?\nB: Yes, of course.",
    "options": [
      "give A back to B",
      "push",
      "close",
      "have a good night's sleep"
    ],
    "answer": 3,
    "translation": "A: Shimazu Yoshihiroはその戦いをよく眠るしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「よく眠る」を意味する have a good night's sleep が正解です。",
    "optionTranslations": [
      "AをBに返す",
      "押す",
      "閉じる、閉める、閉まる",
      "よく眠る"
    ]
  },
  {
    "id": 335,
    "type": "sentence",
    "text": "Maeda Toshiie built a very large (    ).",
    "options": [
      "joke",
      "idea",
      "volunteer",
      "grass"
    ],
    "answer": 3,
    "translation": "Maeda Toshiieはとても大きな草を建てました。",
    "explanation": "文脈から「草」を意味する grass が正解です。",
    "optionTranslations": [
      "ジョーク、冗談",
      "アイディア、考え",
      "ボランティア",
      "草"
    ]
  },
  {
    "id": 336,
    "type": "conversation",
    "text": "A: What did Katakura Kojuro have?\nB: He had a great (    ).",
    "options": [
      "the other day",
      "off",
      "season",
      "guy"
    ],
    "answer": 0,
    "translation": "A: Katakura Kojuroは何を持っていましたか？\nB: 彼は素晴らしい先日を持っていました。",
    "explanation": "文脈から「先日」を意味する the other day が正解です。",
    "optionTranslations": [
      "先日",
      "離れて",
      "季節",
      "男"
    ]
  },
  {
    "id": 337,
    "type": "sentence",
    "text": "Kuroda Kanbei wanted to (    ) his enemies.",
    "options": [
      "borrow",
      "hike",
      "come back",
      "alive"
    ],
    "answer": 2,
    "translation": "Kuroda Kanbeiは敵を戻ってくる、帰ってくるしたかった。",
    "explanation": "文脈から「戻ってくる、帰ってくる」を意味する come back が正解です。",
    "optionTranslations": [
      "借りる",
      "ハイキングをする",
      "戻ってくる、帰ってくる",
      "生きている"
    ]
  },
  {
    "id": 338,
    "type": "sentence",
    "text": "Chosokabe Motochika ordered his men to (    ).",
    "options": [
      "end",
      "injure",
      "hike",
      "wish"
    ],
    "answer": 2,
    "translation": "Chosokabe Motochikaは部下たちにハイキングをするするよう命じました。",
    "explanation": "文脈から「ハイキングをする」を意味する hike が正解です。",
    "optionTranslations": [
      "終わる、終える",
      "けがをする",
      "ハイキングをする",
      "願う"
    ]
  },
  {
    "id": 339,
    "type": "sentence",
    "text": "It was difficult for Saito Dosan to (    ).",
    "options": [
      "anymore",
      "turn down",
      "tell",
      "sing"
    ],
    "answer": 1,
    "translation": "Saito Dosanにとって(音などを)下げる、断るすることは困難でした。",
    "explanation": "文脈から「(音などを)下げる、断る」を意味する turn down が正解です。",
    "optionTranslations": [
      "これ以上、もう",
      "(音などを)下げる、断る",
      "伝える",
      "歌う"
    ]
  },
  {
    "id": 340,
    "type": "sentence",
    "text": "The most important thing for Kobayakawa Hideaki was his (    ).",
    "options": [
      "project",
      "be sold out",
      "even",
      "over"
    ],
    "answer": 2,
    "translation": "Kobayakawa Hideakiにとって最も重要なものは彼のどこでもでした。",
    "explanation": "文脈から「どこでも」を意味する even が正解です。",
    "optionTranslations": [
      "プロジェクト",
      "売り切れ",
      "どこでも",
      "～を越えて"
    ]
  },
  {
    "id": 341,
    "type": "sentence",
    "text": "It was difficult for Otani Yoshitsugu to (    ).",
    "options": [
      "meet",
      "have good news",
      "answer the telephone",
      "take a trip (to)"
    ],
    "answer": 0,
    "translation": "Otani Yoshitsuguにとって会うすることは困難でした。",
    "explanation": "文脈から「会う」を意味する meet が正解です。",
    "optionTranslations": [
      "会う",
      "良いニュースがある",
      "電話に出る",
      "(～に)旅行に行く"
    ]
  },
  {
    "id": 342,
    "type": "sentence",
    "text": "Saito Dosan was a very (    ) person.",
    "options": [
      "big",
      "enough",
      "serious",
      "long"
    ],
    "answer": 3,
    "translation": "Saito Dosanはとても長い人物でした。",
    "explanation": "文脈から「長い」を意味する long が正解です。",
    "optionTranslations": [
      "大きい",
      "十分な",
      "真剣な",
      "長い"
    ]
  },
  {
    "id": 343,
    "type": "sentence",
    "text": "Oda Nobunaga used a special (    ) in the war.",
    "options": [
      "aquarium",
      "which",
      "for a long time",
      "just"
    ],
    "answer": 2,
    "translation": "Oda Nobunagaは戦争で特別な長い間を使いました。",
    "explanation": "文脈から「長い間」を意味する for a long time が正解です。",
    "optionTranslations": [
      "水族館",
      "どっち",
      "長い間",
      "ただ、まさに"
    ]
  },
  {
    "id": 344,
    "type": "sentence",
    "text": "It was difficult for Kato Yoshiaki to (    ).",
    "options": [
      "wrong",
      "cancel",
      "give",
      "collect"
    ],
    "answer": 1,
    "translation": "Kato Yoshiakiにとってキャンセルするすることは困難でした。",
    "explanation": "文脈から「キャンセルする」を意味する cancel が正解です。",
    "optionTranslations": [
      "間違っている",
      "キャンセルする",
      "与える",
      "集める"
    ]
  },
  {
    "id": 345,
    "type": "conversation",
    "text": "A: Did Saito Dosan (    ) the battle?\nB: Yes, of course.",
    "options": [
      "catch",
      "forget to do",
      "tell",
      "useful"
    ],
    "answer": 3,
    "translation": "A: Saito Dosanはその戦いを役に立つしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「役に立つ」を意味する useful が正解です。",
    "optionTranslations": [
      "捕まえる",
      "～するのを忘れる",
      "伝える",
      "役に立つ"
    ]
  },
  {
    "id": 346,
    "type": "sentence",
    "text": "The most important thing for Tachibana Muneshige was his (    ).",
    "options": [
      "examination",
      "hall",
      "Chinese",
      "against"
    ],
    "answer": 2,
    "translation": "Tachibana Muneshigeにとって最も重要なものは彼の中国人、中国語でした。",
    "explanation": "文脈から「中国人、中国語」を意味する Chinese が正解です。",
    "optionTranslations": [
      "試験",
      "ホール、玄関",
      "中国人、中国語",
      "～に対して"
    ]
  },
  {
    "id": 347,
    "type": "sentence",
    "text": "Saito Dosan built a very large (    ).",
    "options": [
      "chef",
      "how often",
      "list",
      "classmate"
    ],
    "answer": 0,
    "translation": "Saito Dosanはとても大きなシェフを建てました。",
    "explanation": "文脈から「シェフ」を意味する chef が正解です。",
    "optionTranslations": [
      "シェフ",
      "どのくらいの頻度で",
      "リスト",
      "クラスメート"
    ]
  },
  {
    "id": 348,
    "type": "sentence",
    "text": "Takenaka Hanbei used a special (    ) in the war.",
    "options": [
      "hard",
      "towel",
      "rest",
      "fish"
    ],
    "answer": 2,
    "translation": "Takenaka Hanbeiは戦争で特別な休息、休憩を使いました。",
    "explanation": "文脈から「休息、休憩」を意味する rest が正解です。",
    "optionTranslations": [
      "一生懸命に、熱心に",
      "タオル",
      "休息、休憩",
      "魚"
    ]
  },
  {
    "id": 349,
    "type": "conversation",
    "text": "A: What did Tachibana Muneshige have?\nB: He had a great (    ).",
    "options": [
      "sadly",
      "bank",
      "usually",
      "mushroom"
    ],
    "answer": 1,
    "translation": "A: Tachibana Muneshigeは何を持っていましたか？\nB: 彼は素晴らしい銀行を持っていました。",
    "explanation": "文脈から「銀行」を意味する bank が正解です。",
    "optionTranslations": [
      "悲しそうに",
      "銀行",
      "通常",
      "マッシュルーム、きのこ"
    ]
  },
  {
    "id": 350,
    "type": "conversation",
    "text": "A: Why did Tachibana Muneshige (    )?\nB: Because it was necessary.",
    "options": [
      "play catch",
      "practice",
      "keep in touch with A",
      "do well (on)"
    ],
    "answer": 0,
    "translation": "A: なぜTachibana Muneshigeはキャッチボールをするしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「キャッチボールをする」を意味する play catch が正解です。",
    "optionTranslations": [
      "キャッチボールをする",
      "練習する",
      "Aと連絡を取り合う",
      "うまくやる"
    ]
  },
  {
    "id": 351,
    "type": "sentence",
    "text": "The most important thing for Hosokawa Tadaoki was his (    ).",
    "options": [
      "meeting",
      "shoulder",
      "action",
      "on"
    ],
    "answer": 2,
    "translation": "Hosokawa Tadaokiにとって最も重要なものは彼のアクション、行動でした。",
    "explanation": "文脈から「アクション、行動」を意味する action が正解です。",
    "optionTranslations": [
      "会議",
      "肩",
      "アクション、行動",
      "～の上に"
    ]
  },
  {
    "id": 352,
    "type": "sentence",
    "text": "It is a (    ) story about Matsunaga Hisahide.",
    "options": [
      "fresh",
      "deep",
      "have no idea",
      "pretty"
    ],
    "answer": 1,
    "translation": "それはMatsunaga Hisahideについての深い話です。",
    "explanation": "文脈から「深い」を意味する deep が正解です。",
    "optionTranslations": [
      "新鮮な",
      "深い",
      "わからない",
      "可愛い"
    ]
  },
  {
    "id": 353,
    "type": "sentence",
    "text": "The most important thing for Asakura Yoshikage was his (    ).",
    "options": [
      "doughnut",
      "fruit",
      "billion",
      "present"
    ],
    "answer": 1,
    "translation": "Asakura Yoshikageにとって最も重要なものは彼のフルーツでした。",
    "explanation": "文脈から「フルーツ」を意味する fruit が正解です。",
    "optionTranslations": [
      "ドーナッツ",
      "フルーツ",
      "10億",
      "プレゼント"
    ]
  },
  {
    "id": 354,
    "type": "sentence",
    "text": "Katakura Kojuro ordered his men to (    ).",
    "options": [
      "cancel",
      "nervous",
      "eat",
      "worry about"
    ],
    "answer": 3,
    "translation": "Katakura Kojuroは部下たちに～の心配をするするよう命じました。",
    "explanation": "文脈から「～の心配をする」を意味する worry about が正解です。",
    "optionTranslations": [
      "キャンセルする",
      "緊張する",
      "食べる",
      "～の心配をする"
    ]
  },
  {
    "id": 355,
    "type": "sentence",
    "text": "Ii Naomasa wanted to (    ) his enemies.",
    "options": [
      "give up",
      "ask A for help",
      "make friends",
      "thank"
    ],
    "answer": 3,
    "translation": "Ii Naomasaは敵を感謝するしたかった。",
    "explanation": "文脈から「感謝する」を意味する thank が正解です。",
    "optionTranslations": [
      "あきらめる",
      "Aに助けを求める",
      "友達を作る",
      "感謝する"
    ]
  },
  {
    "id": 356,
    "type": "conversation",
    "text": "A: What did Yamanaka Shikanosuke have?\nB: He had a great (    ).",
    "options": [
      "play",
      "start",
      "time",
      "come from"
    ],
    "answer": 1,
    "translation": "A: Yamanaka Shikanosukeは何を持っていましたか？\nB: 彼は素晴らしいスタート、開始を持っていました。",
    "explanation": "文脈から「スタート、開始」を意味する start が正解です。",
    "optionTranslations": [
      "スポーツをする、楽器を",
      "スタート、開始",
      "時間",
      "～出身"
    ]
  },
  {
    "id": 357,
    "type": "sentence",
    "text": "Miyoshi Nagayoshi wanted to (    ) his enemies.",
    "options": [
      "pencil",
      "stop -ing",
      "paint",
      "take part in"
    ],
    "answer": 0,
    "translation": "Miyoshi Nagayoshiは敵をえんぴつしたかった。",
    "explanation": "文脈から「えんぴつ」を意味する pencil が正解です。",
    "optionTranslations": [
      "えんぴつ",
      "～するのをやめる",
      "色を塗る",
      "～に参加する"
    ]
  },
  {
    "id": 358,
    "type": "conversation",
    "text": "A: What did Honda Tadakatsu have?\nB: He had a great (    ).",
    "options": [
      "anyone",
      "locker",
      "usual",
      "online"
    ],
    "answer": 3,
    "translation": "A: Honda Tadakatsuは何を持っていましたか？\nB: 彼は素晴らしいオンラインの、オンラインを持っていました。",
    "explanation": "文脈から「オンラインの、オンライン」を意味する online が正解です。",
    "optionTranslations": [
      "誰でも",
      "ロッカー",
      "普通の",
      "オンラインの、オンライン"
    ]
  },
  {
    "id": 359,
    "type": "sentence",
    "text": "Date Masamune built a very large (    ).",
    "options": [
      "at once",
      "manager",
      "or",
      "peace"
    ],
    "answer": 1,
    "translation": "Date Masamuneはとても大きなマネージャー、管理者を建てました。",
    "explanation": "文脈から「マネージャー、管理者」を意味する manager が正解です。",
    "optionTranslations": [
      "すぐに",
      "マネージャー、管理者",
      "または",
      "平和"
    ]
  },
  {
    "id": 360,
    "type": "sentence",
    "text": "Ukita Hideie built a very large (    ).",
    "options": [
      "had",
      "male",
      "drove",
      "salad"
    ],
    "answer": 3,
    "translation": "Ukita Hideieはとても大きなサラダを建てました。",
    "explanation": "文脈から「サラダ」を意味する salad が正解です。",
    "optionTranslations": [
      "持っていた（haveの過去",
      "男性",
      "運転した（driveの過去",
      "サラダ"
    ]
  },
  {
    "id": 361,
    "type": "conversation",
    "text": "A: Did Honda Tadakatsu like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "not A but B",
      "shortest",
      "tournament",
      "sunglasses"
    ],
    "answer": 0,
    "translation": "A: Honda TadakatsuはそのAではなくBが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「AではなくB」を意味する not A but B が正解です。",
    "optionTranslations": [
      "AではなくB",
      "一番短い、一番背が低",
      "トーナメント",
      "サングラス"
    ]
  },
  {
    "id": 362,
    "type": "conversation",
    "text": "A: What did Yamanaka Shikanosuke have?\nB: He had a great (    ).",
    "options": [
      "on sale",
      "million",
      "passage",
      "else"
    ],
    "answer": 0,
    "translation": "A: Yamanaka Shikanosukeは何を持っていましたか？\nB: 彼は素晴らしい販売中を持っていました。",
    "explanation": "文脈から「販売中」を意味する on sale が正解です。",
    "optionTranslations": [
      "販売中",
      "百万",
      "文脈",
      "他に"
    ]
  },
  {
    "id": 363,
    "type": "sentence",
    "text": "Matsunaga Hisahide ordered his men to (    ).",
    "options": [
      "keep",
      "fix",
      "listen to",
      "injure"
    ],
    "answer": 1,
    "translation": "Matsunaga Hisahideは部下たちに直す、修理するするよう命じました。",
    "explanation": "文脈から「直す、修理する」を意味する fix が正解です。",
    "optionTranslations": [
      "保つ",
      "直す、修理する",
      "～を聞く",
      "けがをする"
    ]
  },
  {
    "id": 364,
    "type": "conversation",
    "text": "A: What did Yamanaka Shikanosuke have?\nB: He had a great (    ).",
    "options": [
      "during",
      "shower",
      "price",
      "support"
    ],
    "answer": 2,
    "translation": "A: Yamanaka Shikanosukeは何を持っていましたか？\nB: 彼は素晴らしい価格、値段を持っていました。",
    "explanation": "文脈から「価格、値段」を意味する price が正解です。",
    "optionTranslations": [
      "～の間",
      "シャワー",
      "価格、値段",
      "サポート、支援"
    ]
  },
  {
    "id": 365,
    "type": "sentence",
    "text": "The battle at Sekigahara was (    ).",
    "options": [
      "would love to do",
      "straight",
      "delicious",
      "lucky"
    ],
    "answer": 2,
    "translation": "関ヶ原の戦いはおいしいものでした。",
    "explanation": "文脈から「おいしい」を意味する delicious が正解です。",
    "optionTranslations": [
      "～したい",
      "まっすぐな",
      "おいしい",
      "幸運な"
    ]
  },
  {
    "id": 366,
    "type": "sentence",
    "text": "Shimazu Yoshihiro ordered his men to (    ).",
    "options": [
      "plan",
      "catch",
      "cloudy",
      "put (A) on"
    ],
    "answer": 2,
    "translation": "Shimazu Yoshihiroは部下たちに曇っているするよう命じました。",
    "explanation": "文脈から「曇っている」を意味する cloudy が正解です。",
    "optionTranslations": [
      "計画する",
      "捕まえる",
      "曇っている",
      "(A)を着る"
    ]
  },
  {
    "id": 367,
    "type": "conversation",
    "text": "A: Why did Hosokawa Tadaoki (    )?\nB: Because it was necessary.",
    "options": [
      "wait",
      "guess",
      "dream",
      "look after"
    ],
    "answer": 0,
    "translation": "A: なぜHosokawa Tadaokiは待つしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「待つ」を意味する wait が正解です。",
    "optionTranslations": [
      "待つ",
      "推測する",
      "夢を見る",
      "世話をする"
    ]
  },
  {
    "id": 368,
    "type": "sentence",
    "text": "Chosokabe Motochika built a very large (    ).",
    "options": [
      "how far",
      "before",
      "minute",
      "solar"
    ],
    "answer": 2,
    "translation": "Chosokabe Motochikaはとても大きな分を建てました。",
    "explanation": "文脈から「分」を意味する minute が正解です。",
    "optionTranslations": [
      "どのくらいの距離",
      "～の前に",
      "分",
      "太陽の、太陽光を利用"
    ]
  },
  {
    "id": 369,
    "type": "conversation",
    "text": "A: Did Sanada Yukimura like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "as well as",
      "athlete",
      "herself",
      "type"
    ],
    "answer": 3,
    "translation": "A: Sanada Yukimuraはそのタイプ、型が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「タイプ、型」を意味する type が正解です。",
    "optionTranslations": [
      "同様に",
      "運動選手",
      "彼女自身",
      "タイプ、型"
    ]
  },
  {
    "id": 370,
    "type": "conversation",
    "text": "A: Did Asakura Yoshikage like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "hurricane",
      "sugar",
      "fan",
      "who"
    ],
    "answer": 3,
    "translation": "A: Asakura Yoshikageはその誰が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「誰」を意味する who が正解です。",
    "optionTranslations": [
      "ハリケーン",
      "砂糖",
      "扇風機、扇子、うちわ、",
      "誰"
    ]
  },
  {
    "id": 371,
    "type": "sentence",
    "text": "It was difficult for Akechi Mitsuhide to (    ).",
    "options": [
      "carry",
      "hear from",
      "ask (A) for",
      "badly"
    ],
    "answer": 0,
    "translation": "Akechi Mitsuhideにとって運ぶすることは困難でした。",
    "explanation": "文脈から「運ぶ」を意味する carry が正解です。",
    "optionTranslations": [
      "運ぶ",
      "～から連絡がある",
      "(A)に～を求める",
      "ひどく"
    ]
  },
  {
    "id": 372,
    "type": "conversation",
    "text": "A: What did Kuroda Kanbei have?\nB: He had a great (    ).",
    "options": [
      "staff",
      "train",
      "area",
      "energy"
    ],
    "answer": 1,
    "translation": "A: Kuroda Kanbeiは何を持っていましたか？\nB: 彼は素晴らしい電車を持っていました。",
    "explanation": "文脈から「電車」を意味する train が正解です。",
    "optionTranslations": [
      "スタッフ",
      "電車",
      "エリア、区画",
      "力"
    ]
  },
  {
    "id": 373,
    "type": "conversation",
    "text": "A: What did Tokugawa Ieyasu have?\nB: He had a great (    ).",
    "options": [
      "package",
      "drink",
      "marathon",
      "hotel"
    ],
    "answer": 0,
    "translation": "A: Tokugawa Ieyasuは何を持っていましたか？\nB: 彼は素晴らしい荷物を持っていました。",
    "explanation": "文脈から「荷物」を意味する package が正解です。",
    "optionTranslations": [
      "荷物",
      "飲み物",
      "マラソン",
      "ホテル"
    ]
  },
  {
    "id": 374,
    "type": "sentence",
    "text": "It is a (    ) story about Takeda Shingen.",
    "options": [
      "expensive",
      "kinder",
      "smart",
      "simple"
    ],
    "answer": 3,
    "translation": "それはTakeda Shingenについての簡単な、シンプルな話です。",
    "explanation": "文脈から「簡単な、シンプルな」を意味する simple が正解です。",
    "optionTranslations": [
      "（値段が）高い",
      "寄り親切な",
      "賢い",
      "簡単な、シンプルな"
    ]
  },
  {
    "id": 375,
    "type": "sentence",
    "text": "It was difficult for Hosokawa Tadaoki to (    ).",
    "options": [
      "cause",
      "give",
      "protect",
      "draw"
    ],
    "answer": 2,
    "translation": "Hosokawa Tadaokiにとって守る、保護するすることは困難でした。",
    "explanation": "文脈から「守る、保護する」を意味する protect が正解です。",
    "optionTranslations": [
      "原因となる",
      "与える",
      "守る、保護する",
      "線を引く、黒で絵を描く"
    ]
  },
  {
    "id": 376,
    "type": "conversation",
    "text": "A: What did Takenaka Hanbei have?\nB: He had a great (    ).",
    "options": [
      "speech",
      "homesick",
      "billion",
      "TV"
    ],
    "answer": 3,
    "translation": "A: Takenaka Hanbeiは何を持っていましたか？\nB: 彼は素晴らしいテレビを持っていました。",
    "explanation": "文脈から「テレビ」を意味する TV が正解です。",
    "optionTranslations": [
      "スピーチ",
      "ホームシックの",
      "10億",
      "テレビ"
    ]
  },
  {
    "id": 377,
    "type": "sentence",
    "text": "The most important thing for Asakura Yoshikage was his (    ).",
    "options": [
      "section",
      "newspaper",
      "photo",
      "after"
    ],
    "answer": 3,
    "translation": "Asakura Yoshikageにとって最も重要なものは彼の～の後ででした。",
    "explanation": "文脈から「～の後で」を意味する after が正解です。",
    "optionTranslations": [
      "一部、区画",
      "新聞",
      "写真",
      "～の後で"
    ]
  },
  {
    "id": 378,
    "type": "conversation",
    "text": "A: What did Sanada Yukimura have?\nB: He had a great (    ).",
    "options": [
      "life",
      "fan",
      "eraser",
      "down"
    ],
    "answer": 1,
    "translation": "A: Sanada Yukimuraは何を持っていましたか？\nB: 彼は素晴らしい扇風機、扇子、うちわ、を持っていました。",
    "explanation": "文脈から「扇風機、扇子、うちわ、」を意味する fan が正解です。",
    "optionTranslations": [
      "命、生活",
      "扇風機、扇子、うちわ、",
      "消しゴム",
      "下"
    ]
  },
  {
    "id": 379,
    "type": "sentence",
    "text": "The most important thing for Uesugi Kenshin was his (    ).",
    "options": [
      "part",
      "rock",
      "country",
      "snake"
    ],
    "answer": 2,
    "translation": "Uesugi Kenshinにとって最も重要なものは彼の国でした。",
    "explanation": "文脈から「国」を意味する country が正解です。",
    "optionTranslations": [
      "部分、パート",
      "岩",
      "国",
      "ヘビ"
    ]
  },
  {
    "id": 380,
    "type": "conversation",
    "text": "A: Did Matsunaga Hisahide like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "advice",
      "all the time",
      "invited",
      "less than"
    ],
    "answer": 1,
    "translation": "A: Matsunaga Hisahideはそのいつも、ずっとが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「いつも、ずっと」を意味する all the time が正解です。",
    "optionTranslations": [
      "アドバイス、助言",
      "いつも、ずっと",
      "招待した（inviteの過去",
      "～未満"
    ]
  },
  {
    "id": 381,
    "type": "conversation",
    "text": "A: What did Sanada Masayuki have?\nB: He had a great (    ).",
    "options": [
      "suitcase",
      "into",
      "mouse",
      "wall"
    ],
    "answer": 2,
    "translation": "A: Sanada Masayukiは何を持っていましたか？\nB: 彼は素晴らしいネズミを持っていました。",
    "explanation": "文脈から「ネズミ」を意味する mouse が正解です。",
    "optionTranslations": [
      "スーツケース",
      "～の中に",
      "ネズミ",
      "壁"
    ]
  },
  {
    "id": 382,
    "type": "conversation",
    "text": "A: Why did Akechi Mitsuhide (    )?\nB: Because it was necessary.",
    "options": [
      "tell A to do",
      "There is -",
      "tired",
      "cloudy"
    ],
    "answer": 2,
    "translation": "A: なぜAkechi Mitsuhideは疲れているしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「疲れている」を意味する tired が正解です。",
    "optionTranslations": [
      "Aに～するよう言う",
      "～がある、いる",
      "疲れている",
      "曇っている"
    ]
  },
  {
    "id": 383,
    "type": "sentence",
    "text": "Akechi Mitsuhide built a very large (    ).",
    "options": [
      "boss",
      "sale",
      "guest",
      "package"
    ],
    "answer": 2,
    "translation": "Akechi Mitsuhideはとても大きなゲスト、客を建てました。",
    "explanation": "文脈から「ゲスト、客」を意味する guest が正解です。",
    "optionTranslations": [
      "ボス、上司",
      "販売、セール",
      "ゲスト、客",
      "荷物"
    ]
  },
  {
    "id": 384,
    "type": "conversation",
    "text": "A: Did Tachibana Muneshige (    ) the battle?\nB: Yes, of course.",
    "options": [
      "find out",
      "snowy",
      "oversleep",
      "attack"
    ],
    "answer": 1,
    "translation": "A: Tachibana Muneshigeはその戦いを雪が降っているしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「雪が降っている」を意味する snowy が正解です。",
    "optionTranslations": [
      "見つける",
      "雪が降っている",
      "寝坊する",
      "攻撃する"
    ]
  },
  {
    "id": 385,
    "type": "conversation",
    "text": "A: Did Kuroda Kanbei like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "telephone",
      "pollution",
      "sadly",
      "elevator"
    ],
    "answer": 2,
    "translation": "A: Kuroda Kanbeiはその悲しそうにが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「悲しそうに」を意味する sadly が正解です。",
    "optionTranslations": [
      "電話",
      "公害",
      "悲しそうに",
      "エレベーター"
    ]
  },
  {
    "id": 386,
    "type": "conversation",
    "text": "A: Did Matsunaga Hisahide like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "pollution",
      "early",
      "coat",
      "leader"
    ],
    "answer": 3,
    "translation": "A: Matsunaga Hisahideはそのリーダーが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「リーダー」を意味する leader が正解です。",
    "optionTranslations": [
      "公害",
      "早く（時間）",
      "コート",
      "リーダー"
    ]
  },
  {
    "id": 387,
    "type": "conversation",
    "text": "A: Did Honda Tadakatsu like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "how often",
      "island",
      "package",
      "at first"
    ],
    "answer": 1,
    "translation": "A: Honda Tadakatsuはその島が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「島」を意味する island が正解です。",
    "optionTranslations": [
      "どのくらいの頻度で",
      "島",
      "荷物",
      "最初"
    ]
  },
  {
    "id": 388,
    "type": "conversation",
    "text": "A: Why did Ii Naomasa (    )?\nB: Because it was necessary.",
    "options": [
      "different",
      "discover",
      "reach",
      "draw"
    ],
    "answer": 3,
    "translation": "A: なぜIi Naomasaは線を引く、黒で絵を描くしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「線を引く、黒で絵を描く」を意味する draw が正解です。",
    "optionTranslations": [
      "異なる",
      "発見する",
      "届く",
      "線を引く、黒で絵を描く"
    ]
  },
  {
    "id": 389,
    "type": "conversation",
    "text": "A: Did Amago Tsunehisa like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "national",
      "tape",
      "road",
      "Olympic"
    ],
    "answer": 0,
    "translation": "A: Amago Tsunehisaはその全国的な、国のが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「全国的な、国の」を意味する national が正解です。",
    "optionTranslations": [
      "全国的な、国の",
      "テープ",
      "道",
      "オリンピック"
    ]
  },
  {
    "id": 390,
    "type": "sentence",
    "text": "It was difficult for Imagawa Yoshimoto to (    ).",
    "options": [
      "contact",
      "graduate from",
      "climb",
      "bring"
    ],
    "answer": 0,
    "translation": "Imagawa Yoshimotoにとって接触する、連絡を取るすることは困難でした。",
    "explanation": "文脈から「接触する、連絡を取る」を意味する contact が正解です。",
    "optionTranslations": [
      "接触する、連絡を取る",
      "～を卒業する",
      "登る",
      "持ってくる"
    ]
  },
  {
    "id": 391,
    "type": "conversation",
    "text": "A: What did Hosokawa Tadaoki have?\nB: He had a great (    ).",
    "options": [
      "science",
      "locker",
      "at least",
      "next"
    ],
    "answer": 2,
    "translation": "A: Hosokawa Tadaokiは何を持っていましたか？\nB: 彼は素晴らしい少なくともを持っていました。",
    "explanation": "文脈から「少なくとも」を意味する at least が正解です。",
    "optionTranslations": [
      "科学",
      "ロッカー",
      "少なくとも",
      "次の、となりの"
    ]
  },
  {
    "id": 392,
    "type": "sentence",
    "text": "It was difficult for Akechi Mitsuhide to (    ).",
    "options": [
      "depend on",
      "win",
      "ask (A) for",
      "travel"
    ],
    "answer": 2,
    "translation": "Akechi Mitsuhideにとって(A)に～を求めるすることは困難でした。",
    "explanation": "文脈から「(A)に～を求める」を意味する ask (A) for が正解です。",
    "optionTranslations": [
      "～を頼る",
      "勝つ",
      "(A)に～を求める",
      "旅行する"
    ]
  },
  {
    "id": 393,
    "type": "sentence",
    "text": "Mori Ranmaru was a very (    ) person.",
    "options": [
      "polite",
      "silent",
      "pretty",
      "excellent"
    ],
    "answer": 1,
    "translation": "Mori Ranmaruはとても静かな人物でした。",
    "explanation": "文脈から「静かな」を意味する silent が正解です。",
    "optionTranslations": [
      "礼儀正しい",
      "静かな",
      "可愛い",
      "素晴らしい"
    ]
  },
  {
    "id": 394,
    "type": "conversation",
    "text": "A: Did Kobayakawa Hideaki (    ) the battle?\nB: Yes, of course.",
    "options": [
      "agree with",
      "help A with B",
      "call",
      "be careful (about)"
    ],
    "answer": 3,
    "translation": "A: Kobayakawa Hideakiはその戦いを～に注意する、気を付けるしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「～に注意する、気を付ける」を意味する be careful (about) が正解です。",
    "optionTranslations": [
      "～に賛成する",
      "AのBを手伝う",
      "呼ぶ、電話する",
      "～に注意する、気を付ける"
    ]
  },
  {
    "id": 395,
    "type": "sentence",
    "text": "Saito Dosan used a special (    ) in the war.",
    "options": [
      "badminton",
      "nurse",
      "across",
      "centimeter"
    ],
    "answer": 2,
    "translation": "Saito Dosanは戦争で特別な横切ってを使いました。",
    "explanation": "文脈から「横切って」を意味する across が正解です。",
    "optionTranslations": [
      "バドミントン",
      "看護師",
      "横切って",
      "センチメートル"
    ]
  },
  {
    "id": 396,
    "type": "sentence",
    "text": "Ukita Hideie wanted to (    ) his enemies.",
    "options": [
      "look forward to doing",
      "sorry",
      "break one's promise",
      "turn off"
    ],
    "answer": 0,
    "translation": "Ukita Hideieは敵を～するのを楽しみにするしたかった。",
    "explanation": "文脈から「～するのを楽しみにする」を意味する look forward to doing が正解です。",
    "optionTranslations": [
      "～するのを楽しみにする",
      "すまなく思う",
      "～の約束を破る",
      "(電気などを)きる"
    ]
  },
  {
    "id": 397,
    "type": "sentence",
    "text": "Kuroda Kanbei used a special (    ) in the war.",
    "options": [
      "guest",
      "safely",
      "river",
      "fashion"
    ],
    "answer": 2,
    "translation": "Kuroda Kanbeiは戦争で特別な川を使いました。",
    "explanation": "文脈から「川」を意味する river が正解です。",
    "optionTranslations": [
      "ゲスト、客",
      "安全に",
      "川",
      "ファッション"
    ]
  },
  {
    "id": 398,
    "type": "conversation",
    "text": "A: Did Kato Yoshiaki (    ) the battle?\nB: Yes, of course.",
    "options": [
      "wish",
      "alive",
      "give",
      "cost"
    ],
    "answer": 1,
    "translation": "A: Kato Yoshiakiはその戦いを生きているしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「生きている」を意味する alive が正解です。",
    "optionTranslations": [
      "願う",
      "生きている",
      "与える",
      "費用がかかる"
    ]
  },
  {
    "id": 399,
    "type": "conversation",
    "text": "A: Why did Chosokabe Motochika (    )?\nB: Because it was necessary.",
    "options": [
      "join",
      "tell A to do",
      "take a shower",
      "study"
    ],
    "answer": 0,
    "translation": "A: なぜChosokabe Motochikaは参加するしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「参加する」を意味する join が正解です。",
    "optionTranslations": [
      "参加する",
      "Aに～するよう言う",
      "シャワーを浴びる",
      "勉強する"
    ]
  },
  {
    "id": 400,
    "type": "sentence",
    "text": "Ukita Hideie wanted to (    ) his enemies.",
    "options": [
      "reach",
      "need to do",
      "spend",
      "lend"
    ],
    "answer": 0,
    "translation": "Ukita Hideieは敵を届くしたかった。",
    "explanation": "文脈から「届く」を意味する reach が正解です。",
    "optionTranslations": [
      "届く",
      "～する必要がある",
      "過ごす、お金をついやす",
      "貸す"
    ]
  },
  {
    "id": 401,
    "type": "sentence",
    "text": "Sanada Yukimura used a special (    ) in the war.",
    "options": [
      "local",
      "pianist",
      "adventure",
      "story"
    ],
    "answer": 2,
    "translation": "Sanada Yukimuraは戦争で特別な冒険を使いました。",
    "explanation": "文脈から「冒険」を意味する adventure が正解です。",
    "optionTranslations": [
      "地元の",
      "ピアニスト",
      "冒険",
      "ストーリー、物語"
    ]
  },
  {
    "id": 402,
    "type": "conversation",
    "text": "A: What did Ukita Hideie have?\nB: He had a great (    ).",
    "options": [
      "how often",
      "toilet",
      "musician",
      "other"
    ],
    "answer": 2,
    "translation": "A: Ukita Hideieは何を持っていましたか？\nB: 彼は素晴らしいミュージシャンを持っていました。",
    "explanation": "文脈から「ミュージシャン」を意味する musician が正解です。",
    "optionTranslations": [
      "どのくらいの頻度で",
      "トイレ（便器）",
      "ミュージシャン",
      "他の"
    ]
  },
  {
    "id": 403,
    "type": "conversation",
    "text": "A: Did Shimazu Yoshihiro (    ) the battle?\nB: Yes, of course.",
    "options": [
      "graduate from",
      "call",
      "ask A to do",
      "worry"
    ],
    "answer": 3,
    "translation": "A: Shimazu Yoshihiroはその戦いを心配するしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「心配する」を意味する worry が正解です。",
    "optionTranslations": [
      "～を卒業する",
      "呼ぶ、電話する",
      "Aに～するよう頼む",
      "心配する"
    ]
  },
  {
    "id": 404,
    "type": "conversation",
    "text": "A: What did Asakura Yoshikage have?\nB: He had a great (    ).",
    "options": [
      "teammate",
      "next to",
      "old",
      "began"
    ],
    "answer": 0,
    "translation": "A: Asakura Yoshikageは何を持っていましたか？\nB: 彼は素晴らしいチームメイトを持っていました。",
    "explanation": "文脈から「チームメイト」を意味する teammate が正解です。",
    "optionTranslations": [
      "チームメイト",
      "～の隣、次",
      "古い、年老いた",
      "始まった、始めた（begin"
    ]
  },
  {
    "id": 405,
    "type": "sentence",
    "text": "Akechi Mitsuhide wanted to (    ) his enemies.",
    "options": [
      "interested",
      "ride",
      "clean",
      "add"
    ],
    "answer": 2,
    "translation": "Akechi Mitsuhideは敵を掃除をする、きれいにすしたかった。",
    "explanation": "文脈から「掃除をする、きれいにす」を意味する clean が正解です。",
    "optionTranslations": [
      "興味がある",
      "乗る",
      "掃除をする、きれいにす",
      "追加する"
    ]
  },
  {
    "id": 406,
    "type": "sentence",
    "text": "The most important thing for Asakura Yoshikage was his (    ).",
    "options": [
      "solar",
      "hardest",
      "someone",
      "course"
    ],
    "answer": 2,
    "translation": "Asakura Yoshikageにとって最も重要なものは彼の誰かでした。",
    "explanation": "文脈から「誰か」を意味する someone が正解です。",
    "optionTranslations": [
      "太陽の、太陽光を利用",
      "一番難しい、一番固い、",
      "誰か",
      "コース"
    ]
  },
  {
    "id": 407,
    "type": "conversation",
    "text": "A: Did Uesugi Kagekatsu like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "rocket",
      "upon",
      "damage",
      "secret"
    ],
    "answer": 1,
    "translation": "A: Uesugi Kagekatsuはその～の上にが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「～の上に」を意味する upon が正解です。",
    "optionTranslations": [
      "ロケット",
      "～の上に",
      "ダメージ、損傷",
      "秘密"
    ]
  },
  {
    "id": 408,
    "type": "sentence",
    "text": "Hojo Ujiyasu built a very large (    ).",
    "options": [
      "make A from B",
      "door",
      "female",
      "energy"
    ],
    "answer": 1,
    "translation": "Hojo Ujiyasuはとても大きなドアを建てました。",
    "explanation": "文脈から「ドア」を意味する door が正解です。",
    "optionTranslations": [
      "BからAを作る(原料)",
      "ドア",
      "女性",
      "力"
    ]
  },
  {
    "id": 409,
    "type": "conversation",
    "text": "A: What did Kuroda Kanbei have?\nB: He had a great (    ).",
    "options": [
      "safety",
      "space",
      "sweater",
      "a little"
    ],
    "answer": 0,
    "translation": "A: Kuroda Kanbeiは何を持っていましたか？\nB: 彼は素晴らしい安全を持っていました。",
    "explanation": "文脈から「安全」を意味する safety が正解です。",
    "optionTranslations": [
      "安全",
      "宇宙",
      "セーター",
      "少し"
    ]
  },
  {
    "id": 410,
    "type": "sentence",
    "text": "Honda Tadakatsu ordered his men to (    ).",
    "options": [
      "move to",
      "try on",
      "pay (A) for B",
      "more and more"
    ],
    "answer": 1,
    "translation": "Honda Tadakatsuは部下たちに試着するするよう命じました。",
    "explanation": "文脈から「試着する」を意味する try on が正解です。",
    "optionTranslations": [
      "～に移動する、引っ越す",
      "試着する",
      "Bの代金を支払う",
      "ますます"
    ]
  },
  {
    "id": 411,
    "type": "conversation",
    "text": "A: How was Tachibana Muneshige?\nB: He was really (    ).",
    "options": [
      "less",
      "professional",
      "interesting",
      "smart"
    ],
    "answer": 1,
    "translation": "A: Tachibana Muneshigeはどうでしたか？\nB: 彼は本当に専門的なでした。",
    "explanation": "文脈から「専門的な」を意味する professional が正解です。",
    "optionTranslations": [
      "より少ない",
      "専門的な",
      "興味深い",
      "賢い"
    ]
  },
  {
    "id": 412,
    "type": "conversation",
    "text": "A: Did Todo Takatora like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "morning",
      "coat",
      "symbol",
      "near"
    ],
    "answer": 3,
    "translation": "A: Todo Takatoraはその近くにが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「近くに」を意味する near が正解です。",
    "optionTranslations": [
      "朝",
      "コート",
      "象徴",
      "近くに"
    ]
  },
  {
    "id": 413,
    "type": "conversation",
    "text": "A: What did Saito Dosan have?\nB: He had a great (    ).",
    "options": [
      "expert",
      "tool",
      "tiger",
      "drama"
    ],
    "answer": 1,
    "translation": "A: Saito Dosanは何を持っていましたか？\nB: 彼は素晴らしいツール、道具を持っていました。",
    "explanation": "文脈から「ツール、道具」を意味する tool が正解です。",
    "optionTranslations": [
      "専門家",
      "ツール、道具",
      "トラ",
      "ドラマ"
    ]
  },
  {
    "id": 414,
    "type": "sentence",
    "text": "Kuroda Kanbei used a special (    ) in the war.",
    "options": [
      "soon",
      "bank",
      "trip",
      "line"
    ],
    "answer": 2,
    "translation": "Kuroda Kanbeiは戦争で特別な旅行を使いました。",
    "explanation": "文脈から「旅行」を意味する trip が正解です。",
    "optionTranslations": [
      "すぐに",
      "銀行",
      "旅行",
      "ライン、線"
    ]
  },
  {
    "id": 415,
    "type": "sentence",
    "text": "Honda Tadakatsu built a very large (    ).",
    "options": [
      "pocket",
      "list",
      "scarf",
      "dish"
    ],
    "answer": 2,
    "translation": "Honda Tadakatsuはとても大きなマフラーを建てました。",
    "explanation": "文脈から「マフラー」を意味する scarf が正解です。",
    "optionTranslations": [
      "ポケット",
      "リスト",
      "マフラー",
      "皿"
    ]
  },
  {
    "id": 416,
    "type": "sentence",
    "text": "It was difficult for Sanada Masayuki to (    ).",
    "options": [
      "smell",
      "follow",
      "show A around",
      "give up"
    ],
    "answer": 2,
    "translation": "Sanada MasayukiにとってAを案内するすることは困難でした。",
    "explanation": "文脈から「Aを案内する」を意味する show A around が正解です。",
    "optionTranslations": [
      "臭いがする",
      "ついていく",
      "Aを案内する",
      "あきらめる"
    ]
  },
  {
    "id": 417,
    "type": "sentence",
    "text": "The most important thing for Tokugawa Ieyasu was his (    ).",
    "options": [
      "reporter",
      "stew",
      "else",
      "where to go"
    ],
    "answer": 0,
    "translation": "Tokugawa Ieyasuにとって最も重要なものは彼のリポーターでした。",
    "explanation": "文脈から「リポーター」を意味する reporter が正解です。",
    "optionTranslations": [
      "リポーター",
      "シチュー",
      "他に",
      "行くべきところ"
    ]
  },
  {
    "id": 418,
    "type": "sentence",
    "text": "Ii Naomasa wanted to (    ) his enemies.",
    "options": [
      "finish",
      "escape",
      "give A back to B",
      "hear of"
    ],
    "answer": 1,
    "translation": "Ii Naomasaは敵を逃げるしたかった。",
    "explanation": "文脈から「逃げる」を意味する escape が正解です。",
    "optionTranslations": [
      "終わる、終える",
      "逃げる",
      "AをBに返す",
      "～について聞く"
    ]
  },
  {
    "id": 419,
    "type": "sentence",
    "text": "Gotou Matabei built a very large (    ).",
    "options": [
      "sign",
      "wood",
      "left",
      "hole"
    ],
    "answer": 1,
    "translation": "Gotou Matabeiはとても大きな木材を建てました。",
    "explanation": "文脈から「木材」を意味する wood が正解です。",
    "optionTranslations": [
      "サイン、署名",
      "木材",
      "左の",
      "穴"
    ]
  },
  {
    "id": 420,
    "type": "sentence",
    "text": "Ukita Hideie built a very large (    ).",
    "options": [
      "weekend",
      "beach",
      "sick",
      "over there"
    ],
    "answer": 0,
    "translation": "Ukita Hideieはとても大きな週末を建てました。",
    "explanation": "文脈から「週末」を意味する weekend が正解です。",
    "optionTranslations": [
      "週末",
      "ビーチ、海岸",
      "病気の",
      "あそこに(で)"
    ]
  },
  {
    "id": 421,
    "type": "conversation",
    "text": "A: What did Mori Motonari have?\nB: He had a great (    ).",
    "options": [
      "address",
      "be kind to",
      "teammate",
      "group"
    ],
    "answer": 1,
    "translation": "A: Mori Motonariは何を持っていましたか？\nB: 彼は素晴らしい～に親切を持っていました。",
    "explanation": "文脈から「～に親切」を意味する be kind to が正解です。",
    "optionTranslations": [
      "住所",
      "～に親切",
      "チームメイト",
      "グループ"
    ]
  },
  {
    "id": 422,
    "type": "conversation",
    "text": "A: Why did Amago Tsunehisa (    )?\nB: Because it was necessary.",
    "options": [
      "shout at",
      "have lunch",
      "hope",
      "forget to do"
    ],
    "answer": 1,
    "translation": "A: なぜAmago Tsunehisaは昼食を食べるしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「昼食を食べる」を意味する have lunch が正解です。",
    "optionTranslations": [
      "～に向かって叫ぶ",
      "昼食を食べる",
      "望む",
      "～するのを忘れる"
    ]
  },
  {
    "id": 423,
    "type": "sentence",
    "text": "Gotou Matabei thought that the plan was (    ).",
    "options": [
      "have a stomachache",
      "pretty",
      "wide",
      "clever"
    ],
    "answer": 1,
    "translation": "Gotou Matabeiはその計画が可愛いだと考えました。",
    "explanation": "文脈から「可愛い」を意味する pretty が正解です。",
    "optionTranslations": [
      "胃が痛い",
      "可愛い",
      "幅が広い",
      "賢い"
    ]
  },
  {
    "id": 424,
    "type": "sentence",
    "text": "Ukita Hideie ordered his men to (    ).",
    "options": [
      "give",
      "repeat",
      "receive a prize",
      "cause"
    ],
    "answer": 3,
    "translation": "Ukita Hideieは部下たちに原因となるするよう命じました。",
    "explanation": "文脈から「原因となる」を意味する cause が正解です。",
    "optionTranslations": [
      "与える",
      "繰り返す",
      "賞品を受け取る",
      "原因となる"
    ]
  },
  {
    "id": 425,
    "type": "conversation",
    "text": "A: Did Imagawa Yoshimoto like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "living room",
      "importance",
      "movie",
      "track"
    ],
    "answer": 0,
    "translation": "A: Imagawa Yoshimotoはそのリビングが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「リビング」を意味する living room が正解です。",
    "optionTranslations": [
      "リビング",
      "重要性",
      "映画",
      "トラック"
    ]
  },
  {
    "id": 426,
    "type": "sentence",
    "text": "Mori Motonari used a special (    ) in the war.",
    "options": [
      "future",
      "office",
      "carnival",
      "radio"
    ],
    "answer": 0,
    "translation": "Mori Motonariは戦争で特別な将来、未来を使いました。",
    "explanation": "文脈から「将来、未来」を意味する future が正解です。",
    "optionTranslations": [
      "将来、未来",
      "事務所",
      "カーニバル",
      "ラジオ"
    ]
  },
  {
    "id": 427,
    "type": "conversation",
    "text": "A: What did Honda Tadakatsu have?\nB: He had a great (    ).",
    "options": [
      "address",
      "after school",
      "computer",
      "doghouse"
    ],
    "answer": 0,
    "translation": "A: Honda Tadakatsuは何を持っていましたか？\nB: 彼は素晴らしい住所を持っていました。",
    "explanation": "文脈から「住所」を意味する address が正解です。",
    "optionTranslations": [
      "住所",
      "放課後",
      "コンピューター",
      "犬小屋"
    ]
  },
  {
    "id": 428,
    "type": "sentence",
    "text": "The most important thing for Hosokawa Tadaoki was his (    ).",
    "options": [
      "cloud",
      "curtain",
      "hero",
      "drink"
    ],
    "answer": 2,
    "translation": "Hosokawa Tadaokiにとって最も重要なものは彼のヒーローでした。",
    "explanation": "文脈から「ヒーロー」を意味する hero が正解です。",
    "optionTranslations": [
      "雲",
      "カーテン",
      "ヒーロー",
      "飲み物"
    ]
  },
  {
    "id": 429,
    "type": "conversation",
    "text": "A: Did Kuroda Kanbei like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "food",
      "am",
      "speed",
      "trouble"
    ],
    "answer": 0,
    "translation": "A: Kuroda Kanbeiはその食べ物が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「食べ物」を意味する food が正解です。",
    "optionTranslations": [
      "食べ物",
      "Iのbe動詞",
      "スピード",
      "トラブル、問題"
    ]
  },
  {
    "id": 430,
    "type": "sentence",
    "text": "Takeda Shingen used a special (    ) in the war.",
    "options": [
      "female",
      "parent",
      "staff",
      "voice"
    ],
    "answer": 1,
    "translation": "Takeda Shingenは戦争で特別な親を使いました。",
    "explanation": "文脈から「親」を意味する parent が正解です。",
    "optionTranslations": [
      "女性",
      "親",
      "スタッフ",
      "声"
    ]
  },
  {
    "id": 431,
    "type": "sentence",
    "text": "It was difficult for Sanada Masayuki to (    ).",
    "options": [
      "sunny",
      "kick",
      "laugh",
      "travel to"
    ],
    "answer": 2,
    "translation": "Sanada Masayukiにとって笑うすることは困難でした。",
    "explanation": "文脈から「笑う」を意味する laugh が正解です。",
    "optionTranslations": [
      "晴れている",
      "蹴る",
      "笑う",
      "～に旅行に行く"
    ]
  },
  {
    "id": 432,
    "type": "sentence",
    "text": "Yamanaka Shikanosuke was a very (    ) person.",
    "options": [
      "peaceful",
      "favorite",
      "big",
      "not have to do"
    ],
    "answer": 3,
    "translation": "Yamanaka Shikanosukeはとても～しなくてよい人物でした。",
    "explanation": "文脈から「～しなくてよい」を意味する not have to do が正解です。",
    "optionTranslations": [
      "平和な",
      "一番好きな",
      "大きい",
      "～しなくてよい"
    ]
  },
  {
    "id": 433,
    "type": "sentence",
    "text": "It was difficult for Miyoshi Nagayoshi to (    ).",
    "options": [
      "feel like doing",
      "run away",
      "feed",
      "design"
    ],
    "answer": 1,
    "translation": "Miyoshi Nagayoshiにとって逃げるすることは困難でした。",
    "explanation": "文脈から「逃げる」を意味する run away が正解です。",
    "optionTranslations": [
      "～したい気がする",
      "逃げる",
      "エサを与える",
      "デザインする、設計する"
    ]
  },
  {
    "id": 434,
    "type": "conversation",
    "text": "A: What did Sanada Yukimura have?\nB: He had a great (    ).",
    "options": [
      "bat",
      "mystery",
      "resort",
      "for a long time"
    ],
    "answer": 1,
    "translation": "A: Sanada Yukimuraは何を持っていましたか？\nB: 彼は素晴らしいミステリーを持っていました。",
    "explanation": "文脈から「ミステリー」を意味する mystery が正解です。",
    "optionTranslations": [
      "バット",
      "ミステリー",
      "リゾート",
      "長い間"
    ]
  },
  {
    "id": 435,
    "type": "sentence",
    "text": "Katakura Kojuro built a very large (    ).",
    "options": [
      "block",
      "experience",
      "TV program",
      "corner"
    ],
    "answer": 2,
    "translation": "Katakura Kojuroはとても大きなテレビ番組を建てました。",
    "explanation": "文脈から「テレビ番組」を意味する TV program が正解です。",
    "optionTranslations": [
      "ブロック",
      "経験",
      "テレビ番組",
      "コーナー、角"
    ]
  },
  {
    "id": 436,
    "type": "sentence",
    "text": "Gotou Matabei used a special (    ) in the war.",
    "options": [
      "one day",
      "after school",
      "engine",
      "broken"
    ],
    "answer": 0,
    "translation": "Gotou Matabeiは戦争で特別ないつか、ある日を使いました。",
    "explanation": "文脈から「いつか、ある日」を意味する one day が正解です。",
    "optionTranslations": [
      "いつか、ある日",
      "放課後",
      "エンジン",
      "壊れた"
    ]
  },
  {
    "id": 437,
    "type": "conversation",
    "text": "A: Did Matsunaga Hisahide like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "where to go",
      "minute",
      "rice",
      "color"
    ],
    "answer": 3,
    "translation": "A: Matsunaga Hisahideはその色が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「色」を意味する color が正解です。",
    "optionTranslations": [
      "行くべきところ",
      "分",
      "ご飯",
      "色"
    ]
  },
  {
    "id": 438,
    "type": "conversation",
    "text": "A: What did Hojo Ujiyasu have?\nB: He had a great (    ).",
    "options": [
      "son",
      "make A from B",
      "call",
      "by boat"
    ],
    "answer": 3,
    "translation": "A: Hojo Ujiyasuは何を持っていましたか？\nB: 彼は素晴らしいボートでを持っていました。",
    "explanation": "文脈から「ボートで」を意味する by boat が正解です。",
    "optionTranslations": [
      "息子",
      "BからAを作る(原料)",
      "電話",
      "ボートで"
    ]
  },
  {
    "id": 439,
    "type": "sentence",
    "text": "Ukita Hideie built a very large (    ).",
    "options": [
      "by boat",
      "whole",
      "box",
      "time"
    ],
    "answer": 1,
    "translation": "Ukita Hideieはとても大きな全体のを建てました。",
    "explanation": "文脈から「全体の」を意味する whole が正解です。",
    "optionTranslations": [
      "ボートで",
      "全体の",
      "箱",
      "時間"
    ]
  },
  {
    "id": 440,
    "type": "conversation",
    "text": "A: Why did Katakura Kojuro (    )?\nB: Because it was necessary.",
    "options": [
      "fight",
      "do one's homework",
      "sunny",
      "understand"
    ],
    "answer": 1,
    "translation": "A: なぜKatakura Kojuroは～の宿題をするしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「～の宿題をする」を意味する do one's homework が正解です。",
    "optionTranslations": [
      "けんかをする",
      "～の宿題をする",
      "晴れている",
      "理解する"
    ]
  },
  {
    "id": 441,
    "type": "conversation",
    "text": "A: What did Todo Takatora have?\nB: He had a great (    ).",
    "options": [
      "lady",
      "by the way",
      "on the radio",
      "back"
    ],
    "answer": 1,
    "translation": "A: Todo Takatoraは何を持っていましたか？\nB: 彼は素晴らしいところでを持っていました。",
    "explanation": "文脈から「ところで」を意味する by the way が正解です。",
    "optionTranslations": [
      "女性、淑女",
      "ところで",
      "ラジオで",
      "後ろに、戻って"
    ]
  },
  {
    "id": 442,
    "type": "sentence",
    "text": "Akechi Mitsuhide wanted to (    ) his enemies.",
    "options": [
      "fit",
      "ask A to do",
      "get angry",
      "go back"
    ],
    "answer": 1,
    "translation": "Akechi Mitsuhideは敵をAに～するよう頼むしたかった。",
    "explanation": "文脈から「Aに～するよう頼む」を意味する ask A to do が正解です。",
    "optionTranslations": [
      "合う",
      "Aに～するよう頼む",
      "怒る",
      "帰る、戻る"
    ]
  },
  {
    "id": 443,
    "type": "conversation",
    "text": "A: Did Tokugawa Ieyasu like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "soap",
      "space",
      "come from",
      "captain"
    ],
    "answer": 1,
    "translation": "A: Tokugawa Ieyasuはその宇宙が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「宇宙」を意味する space が正解です。",
    "optionTranslations": [
      "石鹸",
      "宇宙",
      "～出身",
      "キャプテン、船長"
    ]
  },
  {
    "id": 444,
    "type": "sentence",
    "text": "Ukita Hideie wanted to (    ) his enemies.",
    "options": [
      "be late for class",
      "drop",
      "go to work",
      "drive"
    ],
    "answer": 2,
    "translation": "Ukita Hideieは敵を仕事に行くしたかった。",
    "explanation": "文脈から「仕事に行く」を意味する go to work が正解です。",
    "optionTranslations": [
      "授業に遅刻する",
      "落とす",
      "仕事に行く",
      "運転する"
    ]
  },
  {
    "id": 445,
    "type": "conversation",
    "text": "A: Why did Akechi Mitsuhide (    )?\nB: Because it was necessary.",
    "options": [
      "talk to oneself",
      "be ready for",
      "go on a trip",
      "have an interview with A"
    ],
    "answer": 2,
    "translation": "A: なぜAkechi Mitsuhideは旅行に行くしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「旅行に行く」を意味する go on a trip が正解です。",
    "optionTranslations": [
      "独り言を言う",
      "～の準備ができている",
      "旅行に行く",
      "Aにインタビューする"
    ]
  },
  {
    "id": 446,
    "type": "conversation",
    "text": "A: What did Akechi Mitsuhide have?\nB: He had a great (    ).",
    "options": [
      "hamburger",
      "city",
      "horse",
      "calendar"
    ],
    "answer": 2,
    "translation": "A: Akechi Mitsuhideは何を持っていましたか？\nB: 彼は素晴らしい馬を持っていました。",
    "explanation": "文脈から「馬」を意味する horse が正解です。",
    "optionTranslations": [
      "ハンバーガー",
      "市",
      "馬",
      "カレンダー"
    ]
  },
  {
    "id": 447,
    "type": "sentence",
    "text": "Hosokawa Tadaoki ordered his men to (    ).",
    "options": [
      "work for",
      "hear of",
      "be able to",
      "win"
    ],
    "answer": 1,
    "translation": "Hosokawa Tadaokiは部下たちに～について聞くするよう命じました。",
    "explanation": "文脈から「～について聞く」を意味する hear of が正解です。",
    "optionTranslations": [
      "～で働く",
      "～について聞く",
      "～できる",
      "勝つ"
    ]
  },
  {
    "id": 448,
    "type": "sentence",
    "text": "Matsunaga Hisahide used a special (    ) in the war.",
    "options": [
      "a friend of mine",
      "ourselves",
      "hobby",
      "custom"
    ],
    "answer": 3,
    "translation": "Matsunaga Hisahideは戦争で特別な習慣を使いました。",
    "explanation": "文脈から「習慣」を意味する custom が正解です。",
    "optionTranslations": [
      "私の友達",
      "私たち自身",
      "趣味",
      "習慣"
    ]
  },
  {
    "id": 449,
    "type": "sentence",
    "text": "Otani Yoshitsugu built a very large (    ).",
    "options": [
      "because of",
      "crayon",
      "all",
      "museum"
    ],
    "answer": 0,
    "translation": "Otani Yoshitsuguはとても大きな～のためにを建てました。",
    "explanation": "文脈から「～のために」を意味する because of が正解です。",
    "optionTranslations": [
      "～のために",
      "クレヨン",
      "全て",
      "博物館"
    ]
  },
  {
    "id": 450,
    "type": "sentence",
    "text": "The most important thing for Toyotomi Hideyoshi was his (    ).",
    "options": [
      "day and night",
      "pocket",
      "custom",
      "culture"
    ],
    "answer": 1,
    "translation": "Toyotomi Hideyoshiにとって最も重要なものは彼のポケットでした。",
    "explanation": "文脈から「ポケット」を意味する pocket が正解です。",
    "optionTranslations": [
      "昼も夜も、絶えず",
      "ポケット",
      "習慣",
      "文化"
    ]
  },
  {
    "id": 451,
    "type": "conversation",
    "text": "A: Did Todo Takatora (    ) the battle?\nB: Yes, of course.",
    "options": [
      "cry",
      "be at home",
      "talk about",
      "begin"
    ],
    "answer": 2,
    "translation": "A: Todo Takatoraはその戦いを～について話をするしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「～について話をする」を意味する talk about が正解です。",
    "optionTranslations": [
      "泣く",
      "家にいる",
      "～について話をする",
      "始める、始まる"
    ]
  },
  {
    "id": 452,
    "type": "sentence",
    "text": "Kuroda Kanbei used a special (    ) in the war.",
    "options": [
      "oven",
      "abroad",
      "so many",
      "all the way"
    ],
    "answer": 3,
    "translation": "Kuroda Kanbeiは戦争で特別なわざわざを使いました。",
    "explanation": "文脈から「わざわざ」を意味する all the way が正解です。",
    "optionTranslations": [
      "オーブン",
      "海外へ、海外で",
      "とてもたくさんの",
      "わざわざ"
    ]
  },
  {
    "id": 453,
    "type": "conversation",
    "text": "A: What did Mori Ranmaru have?\nB: He had a great (    ).",
    "options": [
      "locker",
      "actress",
      "reason",
      "most of"
    ],
    "answer": 0,
    "translation": "A: Mori Ranmaruは何を持っていましたか？\nB: 彼は素晴らしいロッカーを持っていました。",
    "explanation": "文脈から「ロッカー」を意味する locker が正解です。",
    "optionTranslations": [
      "ロッカー",
      "女優",
      "理由",
      "ほとんどの～"
    ]
  },
  {
    "id": 454,
    "type": "sentence",
    "text": "Chosokabe Motochika ordered his men to (    ).",
    "options": [
      "turn up",
      "be late for school",
      "say hello to",
      "sell"
    ],
    "answer": 3,
    "translation": "Chosokabe Motochikaは部下たちに売るするよう命じました。",
    "explanation": "文脈から「売る」を意味する sell が正解です。",
    "optionTranslations": [
      "(音などを)上げる",
      "学校に遅刻する",
      "～によろしく言う",
      "売る"
    ]
  },
  {
    "id": 455,
    "type": "sentence",
    "text": "Date Masamune used a special (    ) in the war.",
    "options": [
      "towel",
      "club",
      "future",
      "church"
    ],
    "answer": 0,
    "translation": "Date Masamuneは戦争で特別なタオルを使いました。",
    "explanation": "文脈から「タオル」を意味する towel が正解です。",
    "optionTranslations": [
      "タオル",
      "クラブ",
      "将来、未来",
      "教会"
    ]
  },
  {
    "id": 456,
    "type": "sentence",
    "text": "Katakura Kojuro wanted to (    ) his enemies.",
    "options": [
      "buy",
      "say hello to",
      "fall down",
      "pick up A"
    ],
    "answer": 3,
    "translation": "Katakura Kojuroは敵をAを車で迎えに行くしたかった。",
    "explanation": "文脈から「Aを車で迎えに行く」を意味する pick up A が正解です。",
    "optionTranslations": [
      "買う",
      "～によろしく言う",
      "落ちる",
      "Aを車で迎えに行く"
    ]
  },
  {
    "id": 457,
    "type": "sentence",
    "text": "Chosokabe Motochika wanted to (    ) his enemies.",
    "options": [
      "tell",
      "change",
      "come out",
      "have time to do"
    ],
    "answer": 2,
    "translation": "Chosokabe Motochikaは敵をでてくるしたかった。",
    "explanation": "文脈から「でてくる」を意味する come out が正解です。",
    "optionTranslations": [
      "伝える",
      "変える",
      "でてくる",
      "～する時間がある"
    ]
  },
  {
    "id": 458,
    "type": "sentence",
    "text": "Honda Tadakatsu thought that the plan was (    ).",
    "options": [
      "young",
      "longest",
      "fun",
      "larger"
    ],
    "answer": 3,
    "translation": "Honda Tadakatsuはその計画がより大きいだと考えました。",
    "explanation": "文脈から「より大きい」を意味する larger が正解です。",
    "optionTranslations": [
      "若い",
      "一番長い",
      "楽しい",
      "より大きい"
    ]
  },
  {
    "id": 459,
    "type": "conversation",
    "text": "A: Why did Sanada Yukimura (    )?\nB: Because it was necessary.",
    "options": [
      "hear from",
      "ask A for help",
      "dream",
      "write back"
    ],
    "answer": 2,
    "translation": "A: なぜSanada Yukimuraは夢を見るしたのですか？\nB: それが必要だったからです。",
    "explanation": "文脈から「夢を見る」を意味する dream が正解です。",
    "optionTranslations": [
      "～から連絡がある",
      "Aに助けを求める",
      "夢を見る",
      "返事を書く"
    ]
  },
  {
    "id": 460,
    "type": "sentence",
    "text": "The battle at Sekigahara was (    ).",
    "options": [
      "wonderful",
      "glad",
      "amazing",
      "straight"
    ],
    "answer": 1,
    "translation": "関ヶ原の戦いは嬉しいものでした。",
    "explanation": "文脈から「嬉しい」を意味する glad が正解です。",
    "optionTranslations": [
      "素晴らしい",
      "嬉しい",
      "素晴らしい",
      "まっすぐな"
    ]
  },
  {
    "id": 461,
    "type": "conversation",
    "text": "A: What did Saito Dosan have?\nB: He had a great (    ).",
    "options": [
      "at the end of",
      "manager",
      "cloud",
      "shoulder"
    ],
    "answer": 2,
    "translation": "A: Saito Dosanは何を持っていましたか？\nB: 彼は素晴らしい雲を持っていました。",
    "explanation": "文脈から「雲」を意味する cloud が正解です。",
    "optionTranslations": [
      "～の終わりに",
      "マネージャー、管理者",
      "雲",
      "肩"
    ]
  },
  {
    "id": 462,
    "type": "sentence",
    "text": "Hosokawa Tadaoki used a special (    ) in the war.",
    "options": [
      "ballet",
      "however",
      "central",
      "eraser"
    ],
    "answer": 3,
    "translation": "Hosokawa Tadaokiは戦争で特別な消しゴムを使いました。",
    "explanation": "文脈から「消しゴム」を意味する eraser が正解です。",
    "optionTranslations": [
      "バレエ",
      "しかし",
      "中央の",
      "消しゴム"
    ]
  },
  {
    "id": 463,
    "type": "sentence",
    "text": "It was difficult for Hosokawa Tadaoki to (    ).",
    "options": [
      "introduce A to B",
      "stay up late",
      "be ready for",
      "prepare"
    ],
    "answer": 1,
    "translation": "Hosokawa Tadaokiにとって遅くまで起きているすることは困難でした。",
    "explanation": "文脈から「遅くまで起きている」を意味する stay up late が正解です。",
    "optionTranslations": [
      "AをBに紹介する",
      "遅くまで起きている",
      "～の準備ができている",
      "準備をする"
    ]
  },
  {
    "id": 464,
    "type": "conversation",
    "text": "A: Did Miyoshi Nagayoshi like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "true",
      "hallway",
      "point",
      "play"
    ],
    "answer": 0,
    "translation": "A: Miyoshi Nagayoshiはその本当のが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「本当の」を意味する true が正解です。",
    "optionTranslations": [
      "本当の",
      "廊下",
      "ポイント、点",
      "スポーツをする、楽器を"
    ]
  },
  {
    "id": 465,
    "type": "sentence",
    "text": "The most important thing for Uesugi Kagekatsu was his (    ).",
    "options": [
      "both A and B",
      "easily",
      "part-time",
      "garbage"
    ],
    "answer": 2,
    "translation": "Uesugi Kagekatsuにとって最も重要なものは彼の非常勤のでした。",
    "explanation": "文脈から「非常勤の」を意味する part-time が正解です。",
    "optionTranslations": [
      "AとBの両方",
      "簡単に",
      "非常勤の",
      "ゴミ"
    ]
  },
  {
    "id": 466,
    "type": "conversation",
    "text": "A: Did Imagawa Yoshimoto (    ) the battle?\nB: Yes, of course.",
    "options": [
      "take a picture",
      "practice",
      "happen",
      "crowded"
    ],
    "answer": 1,
    "translation": "A: Imagawa Yoshimotoはその戦いを練習するしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「練習する」を意味する practice が正解です。",
    "optionTranslations": [
      "写真を撮る",
      "練習する",
      "起こる",
      "混んでいる"
    ]
  },
  {
    "id": 467,
    "type": "sentence",
    "text": "Date Masamune used a special (    ) in the war.",
    "options": [
      "desk",
      "card",
      "apple",
      "broken"
    ],
    "answer": 1,
    "translation": "Date Masamuneは戦争で特別なカードを使いました。",
    "explanation": "文脈から「カード」を意味する card が正解です。",
    "optionTranslations": [
      "勉強机",
      "カード",
      "リンゴ",
      "壊れた"
    ]
  },
  {
    "id": 468,
    "type": "sentence",
    "text": "Matsunaga Hisahide ordered his men to (    ).",
    "options": [
      "be interested in",
      "take a walk",
      "call A back",
      "change"
    ],
    "answer": 0,
    "translation": "Matsunaga Hisahideは部下たちに～に興味があるするよう命じました。",
    "explanation": "文脈から「～に興味がある」を意味する be interested in が正解です。",
    "optionTranslations": [
      "～に興味がある",
      "散歩をする",
      "Aに電話をかけなおす",
      "変える"
    ]
  },
  {
    "id": 469,
    "type": "sentence",
    "text": "Akechi Mitsuhide thought that the plan was (    ).",
    "options": [
      "lucky",
      "everybody",
      "powerful",
      "sleepy"
    ],
    "answer": 3,
    "translation": "Akechi Mitsuhideはその計画が眠いだと考えました。",
    "explanation": "文脈から「眠い」を意味する sleepy が正解です。",
    "optionTranslations": [
      "幸運な",
      "みんな",
      "強力な",
      "眠い"
    ]
  },
  {
    "id": 470,
    "type": "sentence",
    "text": "The most important thing for Shimazu Yoshihiro was his (    ).",
    "options": [
      "science fiction",
      "world",
      "e-mail",
      "but"
    ],
    "answer": 0,
    "translation": "Shimazu Yoshihiroにとって最も重要なものは彼のサイエンス・フィクションでした。",
    "explanation": "文脈から「サイエンス・フィクション」を意味する science fiction が正解です。",
    "optionTranslations": [
      "サイエンス・フィクション",
      "世界",
      "Eメール",
      "しかし"
    ]
  },
  {
    "id": 471,
    "type": "conversation",
    "text": "A: Did Naoe Kanetsugu like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "kilogram",
      "park",
      "aunt",
      "tooth"
    ],
    "answer": 2,
    "translation": "A: Naoe Kanetsuguはその叔母が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「叔母」を意味する aunt が正解です。",
    "optionTranslations": [
      "キログラム",
      "公園",
      "叔母",
      "歯（1本）"
    ]
  },
  {
    "id": 472,
    "type": "conversation",
    "text": "A: What did Asakura Yoshikage have?\nB: He had a great (    ).",
    "options": [
      "weekend",
      "leaf",
      "any",
      "inside"
    ],
    "answer": 3,
    "translation": "A: Asakura Yoshikageは何を持っていましたか？\nB: 彼は素晴らしい中、内側を持っていました。",
    "explanation": "文脈から「中、内側」を意味する inside が正解です。",
    "optionTranslations": [
      "週末",
      "葉",
      "いずれの",
      "中、内側"
    ]
  },
  {
    "id": 473,
    "type": "conversation",
    "text": "A: What did Todo Takatora have?\nB: He had a great (    ).",
    "options": [
      "holiday",
      "friend",
      "stood",
      "passenger"
    ],
    "answer": 3,
    "translation": "A: Todo Takatoraは何を持っていましたか？\nB: 彼は素晴らしい乗客を持っていました。",
    "explanation": "文脈から「乗客」を意味する passenger が正解です。",
    "optionTranslations": [
      "祝日",
      "友達",
      "立った（standの過去形）",
      "乗客"
    ]
  },
  {
    "id": 474,
    "type": "sentence",
    "text": "Mori Ranmaru ordered his men to (    ).",
    "options": [
      "pepper",
      "jump",
      "go",
      "stop -ing"
    ],
    "answer": 0,
    "translation": "Mori Ranmaruは部下たちにこしょうするよう命じました。",
    "explanation": "文脈から「こしょう」を意味する pepper が正解です。",
    "optionTranslations": [
      "こしょう",
      "ジャンプする",
      "行く",
      "～するのをやめる"
    ]
  },
  {
    "id": 475,
    "type": "sentence",
    "text": "Date Masamune used a special (    ) in the war.",
    "options": [
      "astronaut",
      "copy",
      "ghost",
      "together"
    ],
    "answer": 1,
    "translation": "Date Masamuneは戦争で特別なコピーを使いました。",
    "explanation": "文脈から「コピー」を意味する copy が正解です。",
    "optionTranslations": [
      "宇宙飛行士",
      "コピー",
      "おばけ、幽霊",
      "一緒に"
    ]
  },
  {
    "id": 476,
    "type": "conversation",
    "text": "A: Did Katakura Kojuro like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "video",
      "book",
      "sign",
      "dentist"
    ],
    "answer": 3,
    "translation": "A: Katakura Kojuroはその歯医者が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「歯医者」を意味する dentist が正解です。",
    "optionTranslations": [
      "ビデオ",
      "本",
      "サイン、署名",
      "歯医者"
    ]
  },
  {
    "id": 477,
    "type": "sentence",
    "text": "The most important thing for Tokugawa Ieyasu was his (    ).",
    "options": [
      "guy",
      "although",
      "together",
      "capital"
    ],
    "answer": 3,
    "translation": "Tokugawa Ieyasuにとって最も重要なものは彼の資本でした。",
    "explanation": "文脈から「資本」を意味する capital が正解です。",
    "optionTranslations": [
      "男",
      "～だけれども",
      "一緒に",
      "資本"
    ]
  },
  {
    "id": 478,
    "type": "sentence",
    "text": "Sanada Masayuki built a very large (    ).",
    "options": [
      "page",
      "leaf",
      "speed",
      "went"
    ],
    "answer": 2,
    "translation": "Sanada Masayukiはとても大きなスピードを建てました。",
    "explanation": "文脈から「スピード」を意味する speed が正解です。",
    "optionTranslations": [
      "ページ",
      "葉",
      "スピード",
      "行った（goの過去形）"
    ]
  },
  {
    "id": 479,
    "type": "conversation",
    "text": "A: Did Mori Motonari like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "on TV",
      "photographer",
      "ran",
      "shortest"
    ],
    "answer": 0,
    "translation": "A: Mori Motonariはそのテレビでが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「テレビで」を意味する on TV が正解です。",
    "optionTranslations": [
      "テレビで",
      "写真家",
      "走った（runの過去形）",
      "一番短い、一番背が低"
    ]
  },
  {
    "id": 480,
    "type": "sentence",
    "text": "Naoe Kanetsugu wanted to (    ) his enemies.",
    "options": [
      "shock",
      "leave",
      "jump",
      "attack"
    ],
    "answer": 0,
    "translation": "Naoe Kanetsuguは敵を衝撃を与える、驚かすしたかった。",
    "explanation": "文脈から「衝撃を与える、驚かす」を意味する shock が正解です。",
    "optionTranslations": [
      "衝撃を与える、驚かす",
      "去る、そのままにしておく",
      "ジャンプする",
      "攻撃する"
    ]
  },
  {
    "id": 481,
    "type": "sentence",
    "text": "It is a (    ) story about Amago Tsunehisa.",
    "options": [
      "comfortable",
      "familiar",
      "boring",
      "necessary"
    ],
    "answer": 2,
    "translation": "それはAmago Tsunehisaについての退屈な話です。",
    "explanation": "文脈から「退屈な」を意味する boring が正解です。",
    "optionTranslations": [
      "快適な",
      "良く知っている、身近な",
      "退屈な",
      "必要な"
    ]
  },
  {
    "id": 482,
    "type": "conversation",
    "text": "A: How was Gotou Matabei?\nB: He was really (    ).",
    "options": [
      "have to",
      "must",
      "perfect",
      "traditional"
    ],
    "answer": 1,
    "translation": "A: Gotou Matabeiはどうでしたか？\nB: 彼は本当に～しなければならないでした。",
    "explanation": "文脈から「～しなければならない」を意味する must が正解です。",
    "optionTranslations": [
      "～しなくてはいけない",
      "～しなければならない",
      "かんぺきな",
      "伝統的な"
    ]
  },
  {
    "id": 483,
    "type": "conversation",
    "text": "A: Did Hosokawa Tadaoki like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "ear",
      "holiday",
      "like",
      "bit"
    ],
    "answer": 0,
    "translation": "A: Hosokawa Tadaokiはその耳が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「耳」を意味する ear が正解です。",
    "optionTranslations": [
      "耳",
      "祝日",
      "好き",
      "少し"
    ]
  },
  {
    "id": 484,
    "type": "sentence",
    "text": "Mori Motonari built a very large (    ).",
    "options": [
      "wood",
      "century",
      "bit",
      "temperature"
    ],
    "answer": 2,
    "translation": "Mori Motonariはとても大きな少しを建てました。",
    "explanation": "文脈から「少し」を意味する bit が正解です。",
    "optionTranslations": [
      "木材",
      "世紀",
      "少し",
      "温度"
    ]
  },
  {
    "id": 485,
    "type": "sentence",
    "text": "The most important thing for Miyoshi Nagayoshi was his (    ).",
    "options": [
      "also",
      "rain",
      "state",
      "together"
    ],
    "answer": 2,
    "translation": "Miyoshi Nagayoshiにとって最も重要なものは彼の州でした。",
    "explanation": "文脈から「州」を意味する state が正解です。",
    "optionTranslations": [
      "～もまた",
      "雨",
      "州",
      "一緒に"
    ]
  },
  {
    "id": 486,
    "type": "conversation",
    "text": "A: What did Yamanaka Shikanosuke have?\nB: He had a great (    ).",
    "options": [
      "word",
      "date",
      "eye",
      "future"
    ],
    "answer": 2,
    "translation": "A: Yamanaka Shikanosukeは何を持っていましたか？\nB: 彼は素晴らしい目を持っていました。",
    "explanation": "文脈から「目」を意味する eye が正解です。",
    "optionTranslations": [
      "言葉、語",
      "日付",
      "目",
      "将来、未来"
    ]
  },
  {
    "id": 487,
    "type": "conversation",
    "text": "A: Did Tokugawa Ieyasu (    ) the battle?\nB: Yes, of course.",
    "options": [
      "be ready for",
      "lend",
      "keep",
      "get in"
    ],
    "answer": 2,
    "translation": "A: Tokugawa Ieyasuはその戦いを保つしましたか？\nB: はい、もちろんです。",
    "explanation": "文脈から「保つ」を意味する keep が正解です。",
    "optionTranslations": [
      "～の準備ができている",
      "貸す",
      "保つ",
      "入る、乗り込む"
    ]
  },
  {
    "id": 488,
    "type": "sentence",
    "text": "Yamanaka Shikanosuke built a very large (    ).",
    "options": [
      "guy",
      "park",
      "sky",
      "fashion"
    ],
    "answer": 0,
    "translation": "Yamanaka Shikanosukeはとても大きな男を建てました。",
    "explanation": "文脈から「男」を意味する guy が正解です。",
    "optionTranslations": [
      "男",
      "公園",
      "空",
      "ファッション"
    ]
  },
  {
    "id": 489,
    "type": "conversation",
    "text": "A: What did Maeda Toshiie have?\nB: He had a great (    ).",
    "options": [
      "storm",
      "tree",
      "horse",
      "gift"
    ],
    "answer": 0,
    "translation": "A: Maeda Toshiieは何を持っていましたか？\nB: 彼は素晴らしい嵐を持っていました。",
    "explanation": "文脈から「嵐」を意味する storm が正解です。",
    "optionTranslations": [
      "嵐",
      "木",
      "馬",
      "贈り物"
    ]
  },
  {
    "id": 490,
    "type": "sentence",
    "text": "The most important thing for Miyoshi Nagayoshi was his (    ).",
    "options": [
      "staff",
      "also",
      "million",
      "where to go"
    ],
    "answer": 1,
    "translation": "Miyoshi Nagayoshiにとって最も重要なものは彼の～もまたでした。",
    "explanation": "文脈から「～もまた」を意味する also が正解です。",
    "optionTranslations": [
      "スタッフ",
      "～もまた",
      "百万",
      "行くべきところ"
    ]
  },
  {
    "id": 491,
    "type": "sentence",
    "text": "Todo Takatora ordered his men to (    ).",
    "options": [
      "look around",
      "luckily",
      "work",
      "wake"
    ],
    "answer": 2,
    "translation": "Todo Takatoraは部下たちに働くするよう命じました。",
    "explanation": "文脈から「働く」を意味する work が正解です。",
    "optionTranslations": [
      "見回す",
      "運よく",
      "働く",
      "目を覚ます"
    ]
  },
  {
    "id": 492,
    "type": "conversation",
    "text": "A: What did Mori Motonari have?\nB: He had a great (    ).",
    "options": [
      "pancake",
      "step",
      "boss",
      "forgot"
    ],
    "answer": 2,
    "translation": "A: Mori Motonariは何を持っていましたか？\nB: 彼は素晴らしいボス、上司を持っていました。",
    "explanation": "文脈から「ボス、上司」を意味する boss が正解です。",
    "optionTranslations": [
      "パンケーキ",
      "ステップ、段階",
      "ボス、上司",
      "忘れた（forgetの過去"
    ]
  },
  {
    "id": 493,
    "type": "conversation",
    "text": "A: Did Matsunaga Hisahide like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "bakery",
      "worker",
      "sale",
      "importance"
    ],
    "answer": 1,
    "translation": "A: Matsunaga Hisahideはその働く人が好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「働く人」を意味する worker が正解です。",
    "optionTranslations": [
      "パン屋",
      "働く人",
      "販売、セール",
      "重要性"
    ]
  },
  {
    "id": 494,
    "type": "conversation",
    "text": "A: What did Ishida Mitsunari have?\nB: He had a great (    ).",
    "options": [
      "pie",
      "page",
      "radio",
      "snowboard"
    ],
    "answer": 0,
    "translation": "A: Ishida Mitsunariは何を持っていましたか？\nB: 彼は素晴らしいパイを持っていました。",
    "explanation": "文脈から「パイ」を意味する pie が正解です。",
    "optionTranslations": [
      "パイ",
      "ページ",
      "ラジオ",
      "スノーボード"
    ]
  },
  {
    "id": 495,
    "type": "conversation",
    "text": "A: How was Imagawa Yoshimoto?\nB: He was really (    ).",
    "options": [
      "warm",
      "wonderful",
      "important",
      "friendly"
    ],
    "answer": 3,
    "translation": "A: Imagawa Yoshimotoはどうでしたか？\nB: 彼は本当に親しみやすいでした。",
    "explanation": "文脈から「親しみやすい」を意味する friendly が正解です。",
    "optionTranslations": [
      "暖かい",
      "素晴らしい",
      "重要な",
      "親しみやすい"
    ]
  },
  {
    "id": 496,
    "type": "sentence",
    "text": "Takeda Shingen used a special (    ) in the war.",
    "options": [
      "vegetable",
      "voice",
      "online",
      "dance"
    ],
    "answer": 3,
    "translation": "Takeda Shingenは戦争で特別なダンス、踊りを使いました。",
    "explanation": "文脈から「ダンス、踊り」を意味する dance が正解です。",
    "optionTranslations": [
      "野菜",
      "声",
      "オンラインの、オンライン",
      "ダンス、踊り"
    ]
  },
  {
    "id": 497,
    "type": "sentence",
    "text": "Mori Ranmaru ordered his men to (    ).",
    "options": [
      "be late for class",
      "take a train",
      "wake up",
      "care"
    ],
    "answer": 1,
    "translation": "Mori Ranmaruは部下たちに電車に乗るするよう命じました。",
    "explanation": "文脈から「電車に乗る」を意味する take a train が正解です。",
    "optionTranslations": [
      "授業に遅刻する",
      "電車に乗る",
      "目が覚める",
      "世話をする"
    ]
  },
  {
    "id": 498,
    "type": "conversation",
    "text": "A: What did Maeda Toshiie have?\nB: He had a great (    ).",
    "options": [
      "dollar",
      "paper",
      "part",
      "flight"
    ],
    "answer": 3,
    "translation": "A: Maeda Toshiieは何を持っていましたか？\nB: 彼は素晴らしいフライト、飛行を持っていました。",
    "explanation": "文脈から「フライト、飛行」を意味する flight が正解です。",
    "optionTranslations": [
      "ドル",
      "紙",
      "部分、パート",
      "フライト、飛行"
    ]
  },
  {
    "id": 499,
    "type": "sentence",
    "text": "The battle at Sekigahara was (    ).",
    "options": [
      "big",
      "difference",
      "longer",
      "strange"
    ],
    "answer": 1,
    "translation": "関ヶ原の戦いは違いものでした。",
    "explanation": "文脈から「違い」を意味する difference が正解です。",
    "optionTranslations": [
      "大きい",
      "違い",
      "より長い",
      "奇妙な"
    ]
  },
  {
    "id": 500,
    "type": "conversation",
    "text": "A: Did Ishida Mitsunari like the (    )?\nB: Yes, he liked it very much.",
    "options": [
      "Internet",
      "bat",
      "nurse",
      "for a while"
    ],
    "answer": 1,
    "translation": "A: Ishida Mitsunariはそのバットが好きでしたか？\nB: はい、彼はそれをとても気に入っていました。",
    "explanation": "文脈から「バット」を意味する bat が正解です。",
    "optionTranslations": [
      "インターネット",
      "バット",
      "看護師",
      "しばらくの間"
    ]
  }
];
