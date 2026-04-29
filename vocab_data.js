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
    "text": "Oda Nobunaga wanted to (    ) guns from the merchants.",
    "options": [
      "cook",
      "swim",
      "buy",
      "dance"
    ],
    "answer": 2,
    "translation": "織田信長は商人たちから鉄砲を買いたいと思っていました。",
    "explanation": "鉄砲を「買う」ので buy が正解です。",
    "optionTranslations": [
      "料理する",
      "泳ぐ",
      "買う",
      "踊る"
    ]
  },
  {
    "id": 52,
    "type": "sentence",
    "text": "Tokugawa Ieyasu liked to (    ) medicine by himself.",
    "options": [
      "throw",
      "study",
      "drop",
      "forget"
    ],
    "answer": 1,
    "translation": "徳川家康は自分で薬学を勉強するのが好きでした。",
    "explanation": "薬学を「勉強する」ので study が正解です。",
    "optionTranslations": [
      "投げる",
      "勉強する",
      "落とす",
      "忘れる"
    ]
  },
  {
    "id": 53,
    "type": "conversation",
    "text": "A: When will the long war (    )?\nB: Maybe next year.",
    "options": [
      "end",
      "begin",
      "fly",
      "smile"
    ],
    "answer": 0,
    "translation": "A: この長い戦争はいつ終わるのでしょうか？\nB: たぶん来年です。",
    "explanation": "戦争が「終わる」なので end が正解です。",
    "optionTranslations": [
      "終わる",
      "始まる",
      "飛ぶ",
      "ほほえむ"
    ]
  },
  {
    "id": 54,
    "type": "sentence",
    "text": "Uesugi Kenshin often used to (    ) sake before a battle.",
    "options": [
      "read",
      "eat",
      "drink",
      "write"
    ],
    "answer": 2,
    "translation": "上杉謙信は戦いの前によくお酒を飲みました。",
    "explanation": "お酒を「飲む」ので drink が正解です。",
    "optionTranslations": [
      "読む",
      "食べる",
      "飲む",
      "書く"
    ]
  },
  {
    "id": 55,
    "type": "sentence",
    "text": "Toyotomi Hideyoshi tried to (    ) everything about his enemies.",
    "options": [
      "wash",
      "lose",
      "learn",
      "sleep"
    ],
    "answer": 2,
    "translation": "豊臣秀吉は敵についての全てを学ぼうとしました。",
    "explanation": "敵について「学ぶ」ので learn が正解です。",
    "optionTranslations": [
      "洗う",
      "失う",
      "学ぶ",
      "眠る"
    ]
  },
  {
    "id": 56,
    "type": "sentence",
    "text": "Akechi Mitsuhide decided to (    ) the castle at night.",
    "options": [
      "leave",
      "stay",
      "wait",
      "stop"
    ],
    "answer": 0,
    "translation": "明智光秀は夜に城を出発することを決めました。",
    "explanation": "城を「出発する・去る」なので leave が正解です。",
    "optionTranslations": [
      "去る、出発する",
      "滞在する",
      "待つ",
      "止まる"
    ]
  },
  {
    "id": 57,
    "type": "conversation",
    "text": "A: Did you (    ) the big army of the Hojo clan?\nB: Yes, they are huge.",
    "options": [
      "see",
      "smell",
      "hear",
      "taste"
    ],
    "answer": 0,
    "translation": "A: 北条氏の大きな軍勢を見ましたか？\nB: はい、彼らは巨大です。",
    "explanation": "軍勢を「見る」ので see が正解です。",
    "optionTranslations": [
      "見る、見える",
      "においがする",
      "聞く",
      "味がする"
    ]
  },
  {
    "id": 58,
    "type": "sentence",
    "text": "Takeda Shingen ordered his army to (    ) moving forward.",
    "options": [
      "start",
      "close",
      "end",
      "finish"
    ],
    "answer": 0,
    "translation": "武田信玄は軍に前進し始めるよう命じました。",
    "explanation": "前進し「始める」ので start が正解です。",
    "optionTranslations": [
      "始める",
      "閉める",
      "終わる",
      "終える"
    ]
  },
  {
    "id": 59,
    "type": "sentence",
    "text": "Date Masamune didn't want to (    ) his sword.",
    "options": [
      "pick",
      "drop",
      "catch",
      "touch"
    ],
    "answer": 1,
    "translation": "伊達政宗は自分の剣を落としたくありませんでした。",
    "explanation": "剣を「落とす」なので drop が正解です。",
    "optionTranslations": [
      "拾う",
      "落とす",
      "捕まえる",
      "触る"
    ]
  },
  {
    "id": 60,
    "type": "conversation",
    "text": "A: Can you (    ) me your map?\nB: Sure, here it is.",
    "options": [
      "break",
      "hide",
      "burn",
      "show"
    ],
    "answer": 3,
    "translation": "A: あなたの地図を見せてくれますか？\nB: もちろんです、どうぞ。",
    "explanation": "地図を「見せる」なので show が正解です。",
    "optionTranslations": [
      "壊す",
      "隠す",
      "燃やす",
      "見せる"
    ]
  },
  {
    "id": 61,
    "type": "sentence",
    "text": "Sanada Yukimura didn't (    ) any songs during the battle.",
    "options": [
      "swim",
      "play",
      "sing",
      "dance"
    ],
    "answer": 2,
    "translation": "真田幸村は戦いの間、歌を一切歌いませんでした。",
    "explanation": "歌（songs）を「歌う」なので sing が正解です。",
    "optionTranslations": [
      "泳ぐ",
      "遊ぶ",
      "歌う",
      "踊る"
    ]
  },
  {
    "id": 62,
    "type": "sentence",
    "text": "Kuroda Kanbei was able to (    ) a very good picture of the castle.",
    "options": [
      "draw",
      "buy",
      "sell",
      "cut"
    ],
    "answer": 0,
    "translation": "黒田官兵衛は城のとても良い絵を描くことができました。",
    "explanation": "絵を「描く」なので draw が正解です。",
    "optionTranslations": [
      "描く",
      "買う",
      "売る",
      "切る"
    ]
  },
  {
    "id": 63,
    "type": "sentence",
    "text": "Ishida Mitsunari wanted to (    ) a new strategy to win.",
    "options": [
      "try",
      "forget",
      "sleep",
      "throw"
    ],
    "answer": 0,
    "translation": "石田三成は勝つために新しい戦略を試したいと思いました。",
    "explanation": "戦略を「試す」なので try が正解です。",
    "optionTranslations": [
      "試す",
      "忘れる",
      "眠る",
      "投げる"
    ]
  },
  {
    "id": 64,
    "type": "conversation",
    "text": "A: Did Hideyoshi (    ) a letter from his wife?\nB: Yes, he read it with a smile.",
    "options": [
      "give",
      "send",
      "get",
      "make"
    ],
    "answer": 2,
    "translation": "A: 秀吉は妻からの手紙を受け取りましたか？\nB: はい、彼は笑顔でそれを読みました。",
    "explanation": "手紙を「受け取る」なので get が正解です。",
    "optionTranslations": [
      "与える",
      "送る",
      "得る、受け取る",
      "作る"
    ]
  },
  {
    "id": 65,
    "type": "sentence",
    "text": "Mori Motonari was happy to (    ) a gift from his friend.",
    "options": [
      "burn",
      "break",
      "lose",
      "receive"
    ],
    "answer": 3,
    "translation": "毛利元就は友人からの贈り物を受け取って喜んでいました。",
    "explanation": "贈り物を「受け取る」なので receive が正解です。",
    "optionTranslations": [
      "燃やす",
      "壊す",
      "失う",
      "受け取る"
    ]
  },
  {
    "id": 66,
    "type": "sentence",
    "text": "Honda Tadakatsu had to (    ) his work before night.",
    "options": [
      "start",
      "finish",
      "open",
      "begin"
    ],
    "answer": 1,
    "translation": "本多忠勝は夜の前に自分の仕事を終えなければなりませんでした。",
    "explanation": "仕事を「終える」なので finish が正解です。",
    "optionTranslations": [
      "始める",
      "終える",
      "開ける",
      "始める"
    ]
  },
  {
    "id": 67,
    "type": "sentence",
    "text": "Chosokabe Motochika liked to (    ) books about history.",
    "options": [
      "drink",
      "read",
      "write",
      "eat"
    ],
    "answer": 1,
    "translation": "長宗我部元親は歴史についての本を読むのが好きでした。",
    "explanation": "本を「読む」なので read が正解です。",
    "optionTranslations": [
      "飲む",
      "読む",
      "書く",
      "食べる"
    ]
  },
  {
    "id": 68,
    "type": "conversation",
    "text": "A: Please (    ) your weapons before entering the castle.\nB: I understand.",
    "options": [
      "check",
      "drop",
      "hide",
      "forget"
    ],
    "answer": 0,
    "translation": "A: 城に入る前に武器を確認してください。\nB: わかりました。",
    "explanation": "武器を「確認する」なので check が正解です。",
    "optionTranslations": [
      "確認する",
      "落とす",
      "隠す",
      "忘れる"
    ]
  },
  {
    "id": 69,
    "type": "sentence",
    "text": "Maeda Toshiie rushed to (    ) Nobunaga in the battle.",
    "options": [
      "hurt",
      "attack",
      "help",
      "kill"
    ],
    "answer": 2,
    "translation": "前田利家は戦いで信長を助けるために駆けつけました。",
    "explanation": "信長を「助ける」ために駆けつけたので help が正解です。",
    "optionTranslations": [
      "傷つける",
      "攻撃する",
      "助ける",
      "殺す"
    ]
  },
  {
    "id": 70,
    "type": "sentence",
    "text": "Shimazu Yoshihiro ordered his men to (    ) for help.",
    "options": [
      "hide",
      "wait",
      "call",
      "sleep"
    ],
    "answer": 2,
    "translation": "島津義弘は部下たちに助けを呼ぶよう命じました。",
    "explanation": "助けを「呼ぶ（call for help）」なので call が正解です。",
    "optionTranslations": [
      "隠れる",
      "待つ",
      "呼ぶ",
      "眠る"
    ]
  },
  {
    "id": 71,
    "type": "conversation",
    "text": "A: Will you (    ) our army?\nB: Yes, I will fight with you.",
    "options": [
      "stop",
      "break",
      "leave",
      "join"
    ],
    "answer": 3,
    "translation": "A: 私たちの軍に参加しますか？\nB: はい、あなたと共に戦います。",
    "explanation": "軍に「参加する」なので join が正解です。",
    "optionTranslations": [
      "止める",
      "壊す",
      "去る",
      "参加する"
    ]
  },
  {
    "id": 72,
    "type": "sentence",
    "text": "Ii Naomasa liked to (    ) red armor in battle.",
    "options": [
      "sell",
      "take off",
      "wear",
      "buy"
    ],
    "answer": 2,
    "translation": "井伊直政は戦いで赤い鎧を着るのが好きでした。",
    "explanation": "鎧を「着る」なので wear が正解です。",
    "optionTranslations": [
      "売る",
      "脱ぐ",
      "着ている",
      "買う"
    ]
  },
  {
    "id": 73,
    "type": "sentence",
    "text": "Otani Yoshitsugu could not (    ) well because he was sick.",
    "options": [
      "build",
      "fly",
      "speak",
      "swim"
    ],
    "answer": 2,
    "translation": "大谷吉継は病気だったため、うまく話すことができませんでした。",
    "explanation": "病気でうまく「話す」ことができなかったので speak が正解です。",
    "optionTranslations": [
      "建てる",
      "飛ぶ",
      "話す",
      "泳ぐ"
    ]
  },
  {
    "id": 74,
    "type": "sentence",
    "text": "Todo Takatora had to (    ) his plans many times.",
    "options": [
      "forget",
      "change",
      "lose",
      "keep"
    ],
    "answer": 1,
    "translation": "藤堂高虎は何度も自分の計画を変えなければなりませんでした。",
    "explanation": "計画を「変える」なので change が正解です。",
    "optionTranslations": [
      "忘れる",
      "変える",
      "失う",
      "保つ"
    ]
  },
  {
    "id": 75,
    "type": "conversation",
    "text": "A: Do you (    ) we can win tomorrow?\nB: Yes, we must believe it.",
    "options": [
      "laugh",
      "cry",
      "hope",
      "worry"
    ],
    "answer": 2,
    "translation": "A: 明日勝てることを望みますか？\nB: はい、私たちはそれを信じなければなりません。",
    "explanation": "勝てることを「望む（hope）」が正解です。",
    "optionTranslations": [
      "笑う",
      "泣く",
      "望む",
      "心配する"
    ]
  },
  {
    "id": 76,
    "type": "sentence",
    "text": "Takenaka Hanbei felt that he would (    ) more time.",
    "options": [
      "waste",
      "need",
      "throw",
      "lose"
    ],
    "answer": 1,
    "translation": "竹中半兵衛はもっと時間が必要だと感じました。",
    "explanation": "時間を「必要とする」なので need が正解です。",
    "optionTranslations": [
      "無駄にする",
      "必要とする",
      "投げる",
      "失う"
    ]
  },
  {
    "id": 77,
    "type": "sentence",
    "text": "Imagawa Yoshimoto tried to (    ) the rope of the tent.",
    "options": [
      "sell",
      "buy",
      "tie",
      "cut"
    ],
    "answer": 3,
    "translation": "今川義元はテントのロープを切ろうとしました。",
    "explanation": "ロープを「切る」なので cut が正解です。",
    "optionTranslations": [
      "売る",
      "買う",
      "結ぶ",
      "切る"
    ]
  },
  {
    "id": 78,
    "type": "conversation",
    "text": "A: When will the enemy (    ) our castle?\nB: They might come tonight.",
    "options": [
      "attack",
      "help",
      "protect",
      "save"
    ],
    "answer": 0,
    "translation": "A: 敵はいつ私たちの城を攻撃しますか？\nB: 今夜来るかもしれません。",
    "explanation": "城を「攻撃する」なので attack が正解です。",
    "optionTranslations": [
      "攻撃する",
      "助ける",
      "守る",
      "救う"
    ]
  },
  {
    "id": 79,
    "type": "sentence",
    "text": "Asakura Yoshikage couldn't (    ) the name of the spy.",
    "options": [
      "ask",
      "forget",
      "remember",
      "teach"
    ],
    "answer": 2,
    "translation": "朝倉義景はそのスパイの名前を思い出せませんでした。",
    "explanation": "名前を「思い出す」なので remember が正解です。",
    "optionTranslations": [
      "尋ねる",
      "忘れる",
      "覚えている、思い出す",
      "教える"
    ]
  },
  {
    "id": 80,
    "type": "sentence",
    "text": "Matsunaga Hisahide did not want to (    ) his promise.",
    "options": [
      "remember",
      "forget",
      "keep",
      "make"
    ],
    "answer": 1,
    "translation": "松永久秀は自分の約束を忘れたくありませんでした。",
    "explanation": "約束を「忘れる」なので forget が正解です。",
    "optionTranslations": [
      "思い出す",
      "忘れる",
      "守る",
      "作る"
    ]
  },
  {
    "id": 81,
    "type": "sentence",
    "text": "Hojo Ujiyasu liked to (    ) dinner with his family.",
    "options": [
      "cook",
      "throw",
      "drink",
      "eat"
    ],
    "answer": 3,
    "translation": "北条氏康は家族と一緒に夕食を食べるのが好きでした。",
    "explanation": "夕食を「食べる」なので eat が正解です。",
    "optionTranslations": [
      "料理する",
      "投げる",
      "飲む",
      "食べる"
    ]
  },
  {
    "id": 82,
    "type": "conversation",
    "text": "A: Did you (    ) your horse today?\nB: Yes, I made it very clean.",
    "options": [
      "kick",
      "hit",
      "ride",
      "brush"
    ],
    "answer": 3,
    "translation": "A: 今日は馬にブラシをかけましたか？\nB: はい、とてもきれいにしました。",
    "explanation": "きれいにした文脈から馬に「ブラシをかける」が正解です。",
    "optionTranslations": [
      "蹴る",
      "打つ",
      "乗る",
      "ブラシをかける、磨く"
    ]
  },
  {
    "id": 83,
    "type": "sentence",
    "text": "Tachibana Muneshige would carefully (    ) the enemy's movements.",
    "options": [
      "watch",
      "hear",
      "close",
      "smell"
    ],
    "answer": 0,
    "translation": "立花宗茂は敵の動きを注意深く観察しました（じっと見ました）。",
    "explanation": "動きを「じっと見る（観察する）」なので watch が正解です。",
    "optionTranslations": [
      "（じっと）見る",
      "聞く",
      "閉じる",
      "においを嗅ぐ"
    ]
  },
  {
    "id": 84,
    "type": "sentence",
    "text": "Shibata Katsuie tried to (    ) his soldiers safe.",
    "options": [
      "change",
      "break",
      "leave",
      "keep"
    ],
    "answer": 3,
    "translation": "柴田勝家は兵士たちを安全に保とうとしました。",
    "explanation": "安全に「保つ（keep safe）」なので keep が正解です。",
    "optionTranslations": [
      "変える",
      "壊す",
      "去る",
      "保つ"
    ]
  },
  {
    "id": 85,
    "type": "sentence",
    "text": "Saito Dosan was able to (    ) his horse very fast.",
    "options": [
      "cook",
      "sleep",
      "eat",
      "drive"
    ],
    "answer": 3,
    "translation": "斎藤道三は自分の馬をとても速く操縦する（走らせる）ことができました。",
    "explanation": "馬や車を「操縦する」の drive が正解です。（馬はrideも使いますが、drive a horseも可）",
    "optionTranslations": [
      "料理する",
      "眠る",
      "食べる",
      "運転する、操縦する"
    ]
  },
  {
    "id": 86,
    "type": "conversation",
    "text": "A: Did he (    ) the ball hard?\nB: Yes, he practiced kicking it every day.",
    "options": [
      "drop",
      "kick",
      "catch",
      "throw"
    ],
    "answer": 1,
    "translation": "A: 彼はボールを強く蹴りましたか？\nB: はい、彼は毎日蹴る練習をしていました。",
    "explanation": "ボールを「蹴る」なので kick が正解です。",
    "optionTranslations": [
      "落とす",
      "蹴る",
      "捕まえる",
      "投げる"
    ]
  },
  {
    "id": 87,
    "type": "sentence",
    "text": "Ukita Hideie liked to (    ) his room very clean.",
    "options": [
      "burn",
      "break",
      "keep",
      "dirty"
    ],
    "answer": 2,
    "translation": "宇喜多秀家は自分の部屋をとても清潔に保つのが好きでした。",
    "explanation": "清潔に「保つ」なので keep が正解です。",
    "optionTranslations": [
      "燃やす",
      "壊す",
      "保つ",
      "汚す"
    ]
  },
  {
    "id": 88,
    "type": "sentence",
    "text": "Miyoshi Nagayoshi decided to (    ) a long letter to his son.",
    "options": [
      "eat",
      "read",
      "burn",
      "write"
    ],
    "answer": 3,
    "translation": "三好長慶は息子に長い手紙を書くことに決めました。",
    "explanation": "手紙を「書く」なので write が正解です。",
    "optionTranslations": [
      "食べる",
      "読む",
      "燃やす",
      "書く"
    ]
  },
  {
    "id": 89,
    "type": "conversation",
    "text": "A: Did you (    ) to him about the plan?\nB: Yes, we discussed it.",
    "options": [
      "walk",
      "run",
      "listen",
      "talk"
    ],
    "answer": 3,
    "translation": "A: 計画について彼と話しましたか？\nB: はい、話し合いました。",
    "explanation": "彼と「話す」なので talk が正解です。",
    "optionTranslations": [
      "歩く",
      "走る",
      "聞く",
      "話す"
    ]
  },
  {
    "id": 90,
    "type": "sentence",
    "text": "Todo Takatora used to (    ) his men how to build walls.",
    "options": [
      "ask",
      "learn",
      "forget",
      "teach"
    ],
    "answer": 3,
    "translation": "藤堂高虎は部下たちに壁の作り方をよく教えました。",
    "explanation": "作り方を「教える」なので teach が正解です。",
    "optionTranslations": [
      "尋ねる",
      "学ぶ",
      "忘れる",
      "教える"
    ]
  },
  {
    "id": 91,
    "type": "sentence",
    "text": "Katakura Kojuro had to (    ) about the next battle carefully.",
    "options": [
      "dance",
      "think",
      "eat",
      "sleep"
    ],
    "answer": 1,
    "translation": "片倉小十郎は次の戦いについて慎重に考えなければなりませんでした。",
    "explanation": "戦いについて「考える」なので think が正解です。",
    "optionTranslations": [
      "踊る",
      "思う、考える",
      "食べる",
      "眠る"
    ]
  },
  {
    "id": 92,
    "type": "sentence",
    "text": "Yamanaka Shikanosuke tried to (    ) in his lord.",
    "options": [
      "hate",
      "believe",
      "doubt",
      "forget"
    ],
    "answer": 1,
    "translation": "山中鹿之介は自分の主君を信じようとしました。",
    "explanation": "主君を「信じる」なので believe が正解です。",
    "optionTranslations": [
      "憎む",
      "信じる",
      "疑う",
      "忘れる"
    ]
  },
  {
    "id": 93,
    "type": "conversation",
    "text": "A: What was his big (    )?\nB: He wanted to unite the country.",
    "options": [
      "hobby",
      "problem",
      "nightmare",
      "dream"
    ],
    "answer": 3,
    "translation": "A: 彼の大きな夢は何でしたか？\nB: 彼は国を統一したいと思っていました。",
    "explanation": "国を統一するという「夢」なので dream が正解です。",
    "optionTranslations": [
      "趣味",
      "問題",
      "悪夢",
      "夢"
    ]
  },
  {
    "id": 94,
    "type": "sentence",
    "text": "Kobayakawa Hideaki didn't have a good (    ) for the future.",
    "options": [
      "food",
      "drink",
      "clothes",
      "plan"
    ],
    "answer": 3,
    "translation": "小早川秀秋は将来のための良い計画を持っていませんでした。",
    "explanation": "将来のための「計画」なので plan が正解です。",
    "optionTranslations": [
      "食べ物",
      "飲み物",
      "服",
      "計画、プラン"
    ]
  },
  {
    "id": 95,
    "type": "sentence",
    "text": "Amago Tsunehisa would always (    ) hard for his family.",
    "options": [
      "rest",
      "play",
      "work",
      "sleep"
    ],
    "answer": 2,
    "translation": "尼子経久は家族のためにいつも一生懸命働きました。",
    "explanation": "一生懸命「働く」なので work が正解です。",
    "optionTranslations": [
      "休む",
      "遊ぶ",
      "働く",
      "眠る"
    ]
  },
  {
    "id": 96,
    "type": "sentence",
    "text": "Uesugi Kagekatsu didn't know how to (    ) the new gun.",
    "options": [
      "read",
      "eat",
      "use",
      "drink"
    ],
    "answer": 2,
    "translation": "上杉景勝はその新しい鉄砲の使い方を知りませんでした。",
    "explanation": "鉄砲を「使う」なので use が正解です。",
    "optionTranslations": [
      "読む",
      "食べる",
      "使う",
      "飲む"
    ]
  },
  {
    "id": 97,
    "type": "conversation",
    "text": "A: Do you (    ) the name of the castle?\nB: Yes, it's Odawara Castle.",
    "options": [
      "know",
      "build",
      "ask",
      "forget"
    ],
    "answer": 0,
    "translation": "A: その城の名前を知っていますか？\nB: はい、小田原城です。",
    "explanation": "名前を「知っている」なので know が正解です。",
    "optionTranslations": [
      "知っている",
      "建てる",
      "尋ねる",
      "忘れる"
    ]
  },
  {
    "id": 98,
    "type": "sentence",
    "text": "Hosokawa Tadaoki would never (    ) the same mistake.",
    "options": [
      "repeat",
      "forget",
      "stop",
      "lose"
    ],
    "answer": 0,
    "translation": "細川忠興は決して同じ間違いを繰り返しませんでした。",
    "explanation": "間違いを「繰り返す」なので repeat が正解です。",
    "optionTranslations": [
      "繰り返す",
      "忘れる",
      "やめる",
      "失う"
    ]
  },
  {
    "id": 99,
    "type": "sentence",
    "text": "Gotou Matabei wanted to (    ) a great hero.",
    "options": [
      "stay",
      "leave",
      "become",
      "find"
    ],
    "answer": 2,
    "translation": "後藤又兵衛は偉大な英雄になりたいと思っていました。",
    "explanation": "英雄に「なる」なので become が正解です。",
    "optionTranslations": [
      "とどまる",
      "去る",
      "～になる",
      "見つける"
    ]
  },
  {
    "id": 100,
    "type": "sentence",
    "text": "Sanada Masayuki told his sons to (    ) the big battle.",
    "options": [
      "start",
      "win",
      "lose",
      "watch"
    ],
    "answer": 1,
    "translation": "真田昌幸は息子たちにその大戦に勝つよう言いました。",
    "explanation": "戦いに「勝つ」なので win が正解です。",
    "optionTranslations": [
      "始める",
      "勝つ",
      "負ける",
      "見る"
    ]
  }
];
