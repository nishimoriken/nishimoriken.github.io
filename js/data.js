'use strict';

/**
 * KEN NISHIMORI — サイトの全コンテンツデータ
 * 新しい音楽・本・映画・日記・写真を追加するときは、このファイルを編集するだけで
 * トップページと各専用ページの両方に自動で反映されます。
 */
window.SITE_DATA = {
    site: {
        title: 'KEN NISHIMORI',
        subtitle: 'LO-FI ARCHIVE / SOUND · BOOKS · MOVIES · DIARY · 35MM',
        channel: 'CH-03 / VHS-SP',
        copyright: '© KEN NISHIMORI — END OF TAPE'
    },

    profile: {
        windowTitle: 'PROFILE.TXT',
        heading: '画素の荒い古いアメリカ映画みたいに、\n音とことばと風景をテープに残す。',
        nameJa: '西森 健',
        nameEn: 'KEN NISHIMORI',
        bio: '好きな音楽、読んだ本、観た映画、日々の日記、撮影した写真を、淡い白の画面に書き留めています。少しざらついていて、懐かしくて、深夜のロードムービーみたいに静かに流れる個人サイトを目指しています。',
        tags: ['MUSIC', 'BOOKS', 'MOVIES', 'DIARY', 'LO-FI PHOTO', 'COFFEE'],
        featuredPhoto: {
            src: './images/img1.JPG',
            subtitle: '淡い午後の光と、少し荒い記憶。',
            stamp: 'NOV 14 2026',
            label: 'SCENE 01 / HOME MOVIE'
        },
        links: [
            { label: 'GITHUB', href: 'https://github.com/nishimoriken' },
            { label: 'MUSIC', href: './music.html' },
            { label: 'BOOKS', href: './books.html' },
            { label: 'MOVIES', href: './movies.html' },
            { label: 'DIARY', href: './diary.html' },
            { label: 'PHOTOS', href: './photos.html' }
        ]
    },

    /**
     * 好きな音楽
     * お気に入りの曲やアルバムを記録します。
     * 手元の音源を鳴らしたい場合は src: './audio/xxx.mp3' を指定、
     * Spotify / YouTube などのリンクを貼りたい場合は url: 'https://...' を指定できます。
     */
    music: [
        {
            id: 'track-01',
            trackNo: 'SIDE A-01',
            title: 'Paris, Texas',
            artist: 'Ry Cooder (1985)',
            date: '2026.11.24',
            duration: '0:24',
            src: '',
            url: '',
            demoPreset: 'rainy',
            note: 'スライドギターの乾いた響きだけで、夕方のハイウェイや古いモーテルの景色が浮かんでくる。静かな夜に何度も聴いてしまう一曲。',
            tags: ['Soundtrack', 'Guitar']
        },
        {
            id: 'track-02',
            trackNo: 'SIDE A-02',
            title: 'Almost Blue',
            artist: 'Chet Baker (1988)',
            date: '2026.10.18',
            duration: '0:24',
            src: '',
            url: '',
            demoPreset: 'night',
            note: 'かすれたトランペットと少し寂しいメロディが、雨の日や深夜の部屋にすっと馴染む。音の余白がとても美しい。',
            tags: ['Jazz', 'Late Night']
        },
        {
            id: 'track-03',
            trackNo: 'SIDE B-01',
            title: 'Peace Piece',
            artist: 'Bill Evans (1958)',
            date: '2026.09.07',
            duration: '0:24',
            src: '',
            url: '',
            demoPreset: 'morning',
            note: '同じ左手のパターンが静かに繰り返されるなかで、少しずつ景色が変わっていくピアノソロ。淡い朝の光によく合う。',
            tags: ['Piano', 'Jazz']
        }
    ],

    /**
     * 読んだ本
     */
    books: [
        {
            id: 'book-01',
            title: '博士の愛した数式',
            author: '小川 洋子',
            date: '2026.11.19',
            coverColor: '#ebe5d8',
            quote: '記憶が80分しか続かない博士と、静かに積み重なっていく日々の優しさ。',
            summary: '数字の美しさと、人が誰かを思いやる時間の儚さが、淡い光のように残る一冊でした。',
            review: '読み終えたあと、しばらく本を閉じたまま机の上を眺めていたくなるような静けさがありました。\n\nメモを背広いっぱいに貼り付けた博士の姿は切ないのに、不思議と暗さがないのは、その一瞬一瞬を誠実に生きているからなのかもしれません。忘却と記憶のあいだにある温もりを、言葉の選び方ひとつひとつから感じました。',
            tags: ['小説', '静かな物語']
        },
        {
            id: 'book-02',
            title: '陰翳礼讃',
            author: '谷崎 潤一郎',
            date: '2026.10.29',
            coverColor: '#dfe4df',
            quote: '明るすぎない空間のなかにこそ、ものごとの奥行きや美しさが宿る。',
            summary: '光と影のバランス、紙や木の質感について考えさせられるエッセイ。サイトの色味を選ぶときにも思い出しました。',
            review: '真っ白な蛍光灯の下ではなく、障子越しのやわらかい光や、少し黄みがかった和紙の肌触りに美しさを見出す感覚に強く惹かれました。\n\n写真や音楽でも、全部をはっきり見せすぎるより、少し余白や霞が残っているほうが記憶に長く留まる気がします。',
            tags: ['随筆', '美意識']
        },
        {
            id: 'book-03',
            title: '夜は短し歩けよ乙女',
            author: '森見 登美彦',
            date: '2026.09.15',
            coverColor: '#eadcd4',
            quote: '少し不思議で、どこか懐かしい京都の夜を駆け抜けるような読書体験。',
            summary: '古本市や夜の散歩、ちょっとした偶然の連なりが愛おしくなる物語。',
            review: '季節が巡るごとに景色が変わっていく描写がとても心地よくて、読みながら何度も古本屋や夜の川沿いを歩きたくなりました。\n\nユーモアの中にふっと寂しさや懐かしさが混ざる瞬間が好きです。',
            tags: ['小説', '京都']
        }
    ],

    /**
     * 観た映画
     */
    movies: [
        {
            id: 'movie-01',
            ticketNo: 'NO. 001',
            title: 'パリ、テキサス (Paris, Texas)',
            director: 'Wim Wenders',
            year: '1984',
            date: '2026.11.28',
            accentColor: '#d9c5b2',
            quote: '乾いた砂漠とネオンの光、ライ・クーダーのスライドギターがずっと耳に残る。',
            summary: '色褪せたアメリカ南西部のロードムービー。どのカットを切り取っても一枚の写真みたいだった。',
            review: '言葉が少ないのに、カメラの距離感と色だけで登場人物の孤独や優しさが伝わってくる映画でした。\n\n赤いセーター、緑のネオン、埃っぽいモーテルの部屋。画面の粒子ごと記憶に残るような質感に強く惹かれました。深夜に一人で観返したくなる一本です。',
            tags: ['Road Movie', '80s', 'USA']
        },
        {
            id: 'movie-02',
            ticketNo: 'NO. 002',
            title: 'スタンド・バイ・ミー (Stand by Me)',
            director: 'Rob Reiner',
            year: '1986',
            date: '2026.10.22',
            accentColor: '#cdd8d0',
            quote: '12歳の夏、線路の上を歩いていたあの時間だけが永遠に閉じ込められている。',
            summary: '夏の光と少しの切なさが詰まった名作。観るたびに子どもの頃の夕方みたいな匂いを思い出す。',
            review: '何気ない軽口を叩きながら線路を歩くシーンが好きです。大人になってから観返すと、少年たちの無邪気さよりも、その時間がもう戻らないことへの静かな寂しさが胸に残ります。\n\nエンドロールで流れる主題歌まで含めて、完璧な夏の記憶という感じ。',
            tags: ['Coming of Age', '80s', 'Summer']
        },
        {
            id: 'movie-03',
            ticketNo: 'NO. 003',
            title: 'バッファロー\'66 (Buffalo \'66)',
            director: 'Vincent Gallo',
            year: '1998',
            date: '2026.09.19',
            accentColor: '#d5cddb',
            quote: '淡くて少し青みがかった16mmの質感と、不器用なふたりの距離感。',
            summary: 'リバーサルフィルム特有の淡い色合いと、ボウリング場やダイナーの空気感がたまらなくエモい。',
            review: '画面全体がほんのり褪せていて、どこか夢のなかを見ているような手触りの映画でした。\n\n不器用でどうしようもない主人公と、不思議なほど静かに寄り添う彼女のコントラストが印象的です。音楽の使い方も含めて、インディーズ映画の良さが詰まっていました。',
            tags: ['Indie', '90s', '16mm']
        }
    ],

    /**
     * 日記
     */
    diary: [
        {
            id: 'diary-01',
            title: '画素の荒い映画みたいな個人サイトをつくる',
            date: '2026.12.02',
            weather: 'CLOUDY',
            mood: 'CALM',
            excerpt: 'SNSのタイムラインは流れが速すぎるから、古いVHSテープみたいに自分のペースで音や写真や読書メモを置いておける部屋をつくってみたくなった。',
            body: 'SNSのタイムラインは流れが速すぎるから、古いVHSテープみたいに自分のペースで音や写真や読書メモを置いておける部屋をつくってみたくなった。\n\nくっきりしすぎた高解像度よりも、少し画素が荒くて走査線が見えるくらいの淡い白の画面のほうが、記憶の温度に近い気がする。演奏した音源を置いたり、読み終えた本の感想を書き留めたり、散歩の途中で撮った写真を並べたり。\n\nあとから自分で再生し直したときに、その日の空気まで思い出せる場所にしていきたい。',
            tags: ['サイト制作', '日々のこと']
        },
        {
            id: 'diary-02',
            title: '夕方の散歩と、少し冷たい風',
            date: '2026.11.21',
            weather: 'SUNNY',
            mood: 'NOSTALGIC',
            excerpt: '日が落ちるのがずいぶん早くなった。カメラを持って近所を歩くと、建物の壁に落ちる西日の角度がもう冬の気配をしていた。',
            body: '日が落ちるのがずいぶん早くなった。カメラを持って近所を歩くと、建物の壁に落ちる西日の角度がもう冬の気配をしていた。\n\n帰り道に小さな喫茶店でブレンドを飲んで、手帳に思いついたメロディの断片をメモする。特別な出来事は何もなかったけれど、こういう一日が一番長く記憶に残る気がする。',
            tags: ['散歩', '秋']
        },
        {
            id: 'diary-03',
            title: '雨の日に録音をするときの空気',
            date: '2026.10.12',
            weather: 'RAIN',
            mood: 'FOCUSED',
            excerpt: '外で雨が降っていると、部屋の静けさがいつもより少し濃くなる。マイクを立てて弾いてみると、微かに雨音まで混ざっていて悪くなかった。',
            body: '外で雨が降っていると、部屋の静けさがいつもより少し濃くなる。マイクを立てて弾いてみると、微かに雨音まで混ざっていて悪くなかった。\n\nノイズを全部消してしまうこともできるけれど、その日の天気や部屋の湿度がうっすら残っている音源のほうが、あとで聴き返したときに情景が浮かんで好きだ。',
            tags: ['音楽', '雨の日']
        }
    ],

    /**
     * 撮影した写真（リポジトリ内の既存画像を使用）
     */
    photos: [
        {
            id: 'photo-01',
            sceneNo: 'SCENE 01',
            title: 'やわらかな午後',
            date: '2026.11.14',
            stamp: 'NOV 14 2026',
            location: 'WALK / SNAPSHOT',
            caption: '光が少し傾きはじめた時間帯の記録。',
            src: './images/img1.JPG'
        },
        {
            id: 'photo-02',
            sceneNo: 'SCENE 02',
            title: '静かな帰り道',
            date: '2026.10.26',
            stamp: 'OCT 26 2026',
            location: 'EVENING',
            caption: '何気ない景色のなかに、ふと立ち止まりたくなる瞬間がある。',
            src: './images/img2.JPG'
        },
        {
            id: 'photo-03',
            sceneNo: 'SCENE 03',
            title: '風の気配',
            date: '2026.09.30',
            stamp: 'SEP 30 2026',
            location: 'OUTDOORS',
            caption: '季節が切り替わる直前の、少し澄んだ空気。',
            src: './images/img3.JPG'
        },
        {
            id: 'photo-04',
            sceneNo: 'SCENE 04',
            title: '記憶の断片',
            date: '2026.08.19',
            stamp: 'AUG 19 2026',
            location: 'ARCHIVE',
            caption: '色味が気に入って残しておいた一枚。',
            src: './images/img4.JPG'
        },
        {
            id: 'photo-05',
            sceneNo: 'SCENE 05',
            title: '余白のある風景',
            date: '2026.07.11',
            stamp: 'JUL 11 2026',
            location: 'ARCHIVE',
            caption: 'あとから見返すと、その日の温度まで思い出す。',
            src: './images/img4.png'
        }
    ]
};
