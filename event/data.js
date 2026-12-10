// 🎃🎄🍫 季節のイベント占いデータ（共通運勢＋12星座別アドバイス）
const eventFortuneData = {
    halloween: {
        id: "halloween",
        title: "🎃 ハロウィン・特別ナイトリーディング",
        subtitle: "夜の帳が降りる時、不思議な札が告げるあなたの裏運勢",
        startMonth: 10, startDate: 15,
        endMonth: 10, endDate: 31,
        themeClass: "theme-halloween",
        usedCards: `今回使用したカード：
黒猫タロット、ゴーストトランプ`,
        commonCards: "",
        // 全員に共通するイベントの全体運
        commonContent: "ハロウィン期間だけの特別なメッセージです。あなたの心の奥底にある、まだ見ぬ才能が目覚める時。少しミステリアスな選択が、今月の運命を好転させるキッカケになりそうです。",
        
        // 🌟 12星座別のラッキーアドバイス
        horoscope: {
            aries:       { name: "牡羊座", card: "", action: "夜風を感じながら散歩する", item: "黒猫のモチーフ" },
            taurus:      { name: "牡牛座", card: "", action: "少し贅沢なスイーツを食べる", item: "キャンドル" },
            gemini:      { name: "双子座", card: "", action: "秘密の計画をノートに書き出す", item: "紫色のペン" },
            cancer:      { name: "蟹座",   card: "", action: "古い映画やホラー映画を観る", item: "アンティークな鍵" },
            leo:         { name: "獅子座", card: "", action: "いつもと違う未知の道を歩く", item: "ゴールドの指輪" },
            virgo:       { name: "乙女座", card: "", action: "部屋の照明を少し暗くしてみる", item: "お気に入りの香水" },
            libra:       { name: "天秤座", card: "", action: "仮装気分で少し派手な服を着る", item: "ダークチョコレート" },
            scorpio:     { name: "蠍座",   card: "", action: "自分の直感を信じて即決する", item: "タロットカード" },
            sagittarius: { name: "射手座", card: "", action: "不思議な噂話に耳を傾ける", item: "星のチャーム" },
            capricorn:   { name: "山羊座", card: "", action: "普段は読まないジャンルの本を読む", item: "レトロなブックマーク" },
            aquarius:    { name: "水瓶座", card: "", action: "夜遅くに温かい飲み物を飲む", item: "マグカップ" },
            pisces:      { name: "魚座",   card: "", action: "夢日記をつけてみる", item: "シルクの枕カバー" }
        }
    },
    christmas: {
        id: "christmas",
        title: "🎄 聖夜のクリスマス占い",
        subtitle: "星降る夜に、あなたへ贈る幸運のメッセージ",
        startMonth: 12, startDate: 15,
        endMonth: 12, endDate: 25,
        themeClass: "theme-christmas",
        usedCards: `今回使用したカード：
🍡ルナズ すみっコぐらしタロット
🍩おやつタロット/著者・作画：絵描きnon /発行：ekakinontomo
🃏すみっコぐらしトランプ/株式会社エンスカイ
⚔️魔法騎士レイアース マジカルファンタジートランプ`,
        commonCards: `🃏 導きのカード：
すみっコぐらしタロット／6 恋人、カップのナイト
すみっコぐらしトランプ／ハート8、ハートQ`,
        commonContent: "クリスマス限定の全体メッセージ。愛情や優しさを表すカードが沢山。素直に、正直に、一緒にいたい・出かけたいと伝えることが大事。2人でも、みんなでも。どんな場所にいても、どんな環境でも、例え独りでも。ほんの少しの温かさと安寧が訪れますように。",
        horoscope: {
            aries:       { name: "牡羊座", card: "ハートの 3", action: "感謝の気持ちを惜しみなく伝える", item: "ハート型のケーキ、ベリーソース、チョコプレッツェル" },
            taurus:      { name: "牡牛座", card: "ペンタクルのエース", action: "和食の朝ごはんを食べる、剣術", item: "抹茶ドーナツ、海" },
            gemini:      { name: "双子座", card: "16 塔", action: "心配がある時は、ひとりで空を見る", item: "ウエハース、夕暮れ" },
            cancer:      { name: "蟹座",   card: "ワンドの 8", action: "帰宅して眠い時は早めに寝る準備を", item: "棒アイス" },
            leo:         { name: "獅子座", card: "1 魔術師", action: "絵を描く、少し苦手ことをする、歯磨き", item: "黒あめ、キッチンツール" },
            virgo:       { name: "乙女座", card: "13 死神", action: "とにかく睡眠をちゃんと取るべし", item: "ジンジャークッキー、チョコがけクッキー" },
            libra:       { name: "天秤座", card: "ワンドのペイジ", action: "微笑みを忘れないことが成功の秘訣かも", item: "月餅" },
            scorpio:     { name: "蠍座",   card: "ワンドの 4", action: "自分から優しさを分けて、温かい飲み物", item: "ステンドグラスクッキー" },
            sagittarius: { name: "射手座", card: "ペンタクルのナイト", action: "笑顔で元気に手を組まず伸びをする", item: "ハンバーガー" },
            capricorn:   { name: "山羊座", card: "17 星", action: "睡眠を確保して朝ごはんにジャムパン", item: "金平糖" },
            aquarius:    { name: "水瓶座", card: "ソードの 2", action: "感情を整えることで安眠、冷静になる", item: "オペラ（ケーキ）" },
            pisces:      { name: "魚座",   card: "ワンドのナイト", action: "夢を実現するために愛と芸術を学ぶ", item: "ツイスト（パン）、栗きんとん" }
        }
    },
    valentine: {
        id: "valentine",
        title: "🍫 秘密のバレンタイン・ショコラリーディング",
        subtitle: "甘くてちょっぴりビターな、恋と対人の特別な導き",
        startMonth: 2, startDate: 1,
        endMonth: 2, endDate: 15,
        themeClass: "theme-valentine",
        usedCards: `今回使用したカード：
チョコレートタロット、ハートトランプ`,
        commonCards: "",
        commonContent: "バレンタイン限定の愛のメッセージ。心が通じ合う温かい瞬間が増えそうです。自分自身の気持ちに素直になることで、滞っていた関係に甘い進展が訪れます。",
        horoscope: {
            aries:       { name: "牡羊座", card: "", action: "直感で惹かれたカフェに入る", item: "ピンクのリップ" },
            taurus:      { name: "牡牛座", card: "", action: "カカオ分の高いチョコをじっくり味わう", item: "ビターショコラ" },
            gemini:      { name: "双子座", card: "", action: "好きな人や友達に軽い連絡を入れてみる", item: "スマホケース" },
            cancer:      { name: "蟹座",   card: "", action: "手作りのお菓子や料理に挑戦する", item: "エプロン" },
            leo:         { name: "獅子座", card: "", action: "自分の好きなところを3つ褒める", item: "ハートの鏡" },
            virgo:       { name: "乙女座", card: "", action: "机の上の整理整頓をする", item: "レターセット" },
            libra:       { name: "天秤座", card: "", action: "お花の香りのするアイテムを使う", item: "ローズのハンドクリーム" },
            scorpio:     { name: "蠍座",   card: "", action: "秘密のメッセージを心に秘める", item: "鍵付きのノート" },
            sagittarius: { name: "射手座", card: "", action: "行ったことのないお店を開拓する", item: "赤いスニーカー" },
            capricorn:   { name: "山羊座", card: "", action: "お気に入りのカフェで読書する", item: "コーヒーカップ" },
            aquarius:    { name: "水瓶座", card: "", action: "SNSで素敵な投稿にいいねをする", item: "ワイヤレスイヤホン" },
            pisces:      { name: "魚座",   card: "", action: "恋愛映画を観てキュンとする", item: "シルクのスカーフ" }
        }
    },
    midsummer: {
        id: "midsummer",
        title: "☀️ 聖真夏の夜のミッドサマー・リーディング",
        subtitle: "太陽が最も長く輝く神秘の特異日、妖精ではなく妖怪たちも囁くあなたの未来",
        startMonth: 6, startDate: 15, // 6月15日から
        endMonth: 6, endDate: 25,     // 6月25日まで開く
        themeClass: "theme-midsummer",
        usedCards: `今回使用したカード：
ミッドサマーオラクル、妖精タロット`,
        commonCards: "",
        commonContent: "太陽のエネルギーが最高潮に達する夏至の季節。あなたの心に秘められた情熱や、これまで影に隠れていた本当の願いが、眩い光によって照らし出される時です。少し大胆な一歩が、運命を大きく動かします。",
        horoscope: {
            aries:       { name: "牡羊座", card: "", action: "朝一番に太陽の光を浴びる", item: "ゴールドのアクセサリー" },
            taurus:      { name: "牡牛座", card: "", action: "ハーブティーをゆっくり淹れて飲む", item: "ミントの葉" },
            gemini:      { name: "双子座", card: "", action: "お気に入りの音楽を聴きながら散歩する", item: "黄色いリボン" },
            cancer:      { name: "蟹座",   card: "", action: "窓辺に季節の生花を飾る", item: "ガラスのフラワーベース" },
            leo:         { name: "獅子座", card: "", action: "キャンドルの灯りで瞑想してみる", item: "シトリンの原石" },
            virgo:       { name: "乙女座", card: "", action: "リネン素材の服や小物を身につける", item: "白いコットンのハンカチ" },
            libra:       { name: "天秤座", card: "", action: "大切な人に感謝のメッセージを送る", item: "花の香りのアロマ" },
            scorpio:     { name: "蠍座",   card: "", action: "夜、静かに鏡を見つめて自分と対話する", item: "アンティーク風の鏡" },
            sagittarius: { name: "射手座", card: "", action: "裸足で芝生の上を少し歩いてみる", item: "サンダル" },
            capricorn:   { name: "山羊座", card: "", action: "これからの半年間の目標をノートに書く", item: "お気に入りの万年筆" },
            aquarius:    { name: "水瓶座", card: "", action: "夕暮れ時の空をじっと眺める", item: "琥珀色のグラス" },
            pisces:      { name: "魚座",   card: "", action: "枕の下に好きなカードを忍ばせて眠る", item: "シルクの布" }
        }
    }
};
