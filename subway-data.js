// Tokyo Subway network data.
// Each line: id, letter, name, nameJp, color, operator, elevation (relative tube height in 3D), stations
// Stations: [name_en, name_jp, lat, lng]
// Coordinates are real-world lat/lng of stations (geographic).
// 13 lines: 9 Tokyo Metro + 4 Toei.

export const TOKYO_CENTER = { lat: 35.6812, lng: 139.7671 }; // Tokyo Station

export const LINES = [
    // ============ TOKYO METRO ============
    {
        id: 'G', letter: 'G', name: 'Ginza Line', nameJp: '銀座線',
        color: '#FF9500', operator: 'metro', elevation: 9,
        stations: [
            ['Shibuya', '渋谷', 35.6580, 139.7016],
            ['Omote-sando', '表参道', 35.6655, 139.7126],
            ['Gaiemmae', '外苑前', 35.6705, 139.7178],
            ['Aoyama-itchome', '青山一丁目', 35.6727, 139.7240],
            ['Akasaka-mitsuke', '赤坂見附', 35.6770, 139.7370],
            ['Tameike-sanno', '溜池山王', 35.6735, 139.7416],
            ['Toranomon', '虎ノ門', 35.6692, 139.7493],
            ['Shimbashi', '新橋', 35.6663, 139.7585],
            ['Ginza', '銀座', 35.6717, 139.7649],
            ['Kyobashi', '京橋', 35.6766, 139.7702],
            ['Nihombashi', '日本橋', 35.6822, 139.7740],
            ['Mitsukoshimae', '三越前', 35.6856, 139.7733],
            ['Kanda', '神田', 35.6918, 139.7707],
            ['Suehirocho', '末広町', 35.7027, 139.7711],
            ['Ueno-hirokoji', '上野広小路', 35.7080, 139.7741],
            ['Ueno', '上野', 35.7117, 139.7774],
            ['Inaricho', '稲荷町', 35.7117, 139.7838],
            ['Tawaramachi', '田原町', 35.7106, 139.7903],
            ['Asakusa', '浅草', 35.7106, 139.7976]
        ]
    },
    {
        id: 'M', letter: 'M', name: 'Marunouchi Line', nameJp: '丸ノ内線',
        color: '#F62E36', operator: 'metro', elevation: 6,
        stations: [
            ['Ogikubo', '荻窪', 35.7045, 139.6201],
            ['Minami-asagaya', '南阿佐ヶ谷', 35.7008, 139.6357],
            ['Shin-koenji', '新高円寺', 35.6989, 139.6502],
            ['Higashi-koenji', '東高円寺', 35.7045, 139.6612],
            ['Shin-nakano', '新中野', 35.6963, 139.6707],
            ['Nakano-sakaue', '中野坂上', 35.6975, 139.6814],
            ['Nishi-shinjuku', '西新宿', 35.6940, 139.6929],
            ['Shinjuku', '新宿', 35.6896, 139.7006],
            ['Shinjuku-sanchome', '新宿三丁目', 35.6904, 139.7053],
            ['Shinjuku-gyoemmae', '新宿御苑前', 35.6883, 139.7104],
            ['Yotsuya-sanchome', '四谷三丁目', 35.6856, 139.7204],
            ['Yotsuya', '四ツ谷', 35.6862, 139.7305],
            ['Akasaka-mitsuke', '赤坂見附', 35.6770, 139.7370],
            ['Kokkai-gijidomae', '国会議事堂前', 35.6738, 139.7444],
            ['Kasumigaseki', '霞ケ関', 35.6736, 139.7521],
            ['Ginza', '銀座', 35.6717, 139.7649],
            ['Tokyo', '東京', 35.6812, 139.7671],
            ['Otemachi', '大手町', 35.6847, 139.7665],
            ['Awajicho', '淡路町', 35.6918, 139.7681],
            ['Ochanomizu', '御茶ノ水', 35.6993, 139.7659],
            ['Hongo-sanchome', '本郷三丁目', 35.7079, 139.7600],
            ['Korakuen', '後楽園', 35.7075, 139.7515],
            ['Myogadani', '茗荷谷', 35.7159, 139.7401],
            ['Shin-otsuka', '新大塚', 35.7263, 139.7301],
            ['Ikebukuro', '池袋', 35.7295, 139.7109]
        ]
    },
    {
        id: 'H', letter: 'H', name: 'Hibiya Line', nameJp: '日比谷線',
        color: '#B5B5AC', operator: 'metro', elevation: 3,
        stations: [
            ['Naka-meguro', '中目黒', 35.6440, 139.6989],
            ['Ebisu', '恵比寿', 35.6463, 139.7100],
            ['Hiroo', '広尾', 35.6519, 139.7222],
            ['Roppongi', '六本木', 35.6627, 139.7316],
            ['Kamiyacho', '神谷町', 35.6651, 139.7424],
            ['Toranomon Hills', '虎ノ門ヒルズ', 35.6680, 139.7480],
            ['Kasumigaseki', '霞ケ関', 35.6736, 139.7521],
            ['Hibiya', '日比谷', 35.6743, 139.7600],
            ['Ginza', '銀座', 35.6717, 139.7649],
            ['Higashi-ginza', '東銀座', 35.6691, 139.7661],
            ['Tsukiji', '築地', 35.6664, 139.7707],
            ['Hatchobori', '八丁堀', 35.6757, 139.7777],
            ['Kayabacho', '茅場町', 35.6797, 139.7783],
            ['Ningyocho', '人形町', 35.6856, 139.7833],
            ['Kodemmacho', '小伝馬町', 35.6911, 139.7818],
            ['Akihabara', '秋葉原', 35.6984, 139.7731],
            ['Naka-okachimachi', '仲御徒町', 35.7068, 139.7745],
            ['Ueno', '上野', 35.7117, 139.7774],
            ['Iriya', '入谷', 35.7197, 139.7847],
            ['Minowa', '三ノ輪', 35.7270, 139.7919],
            ['Minami-senju', '南千住', 35.7342, 139.7990],
            ['Kita-senju', '北千住', 35.7497, 139.8050]
        ]
    },
    {
        id: 'T', letter: 'T', name: 'Tozai Line', nameJp: '東西線',
        color: '#009BBF', operator: 'metro', elevation: -3,
        stations: [
            ['Nakano', '中野', 35.7066, 139.6657],
            ['Ochiai', '落合', 35.7058, 139.6856],
            ['Takadanobaba', '高田馬場', 35.7126, 139.7037],
            ['Waseda', '早稲田', 35.7059, 139.7196],
            ['Kagurazaka', '神楽坂', 35.7022, 139.7331],
            ['Iidabashi', '飯田橋', 35.7019, 139.7449],
            ['Kudanshita', '九段下', 35.6957, 139.7521],
            ['Takebashi', '竹橋', 35.6900, 139.7588],
            ['Otemachi', '大手町', 35.6847, 139.7665],
            ['Nihombashi', '日本橋', 35.6822, 139.7740],
            ['Kayabacho', '茅場町', 35.6797, 139.7783],
            ['Monzen-nakacho', '門前仲町', 35.6716, 139.7959],
            ['Kiba', '木場', 35.6691, 139.8068],
            ['Toyocho', '東陽町', 35.6695, 139.8174],
            ['Minami-sunamachi', '南砂町', 35.6745, 139.8311],
            ['Nishi-kasai', '西葛西', 35.6657, 139.8568],
            ['Kasai', '葛西', 35.6655, 139.8731],
            ['Urayasu', '浦安', 35.6663, 139.8898],
            ['Minami-gyotoku', '南行徳', 35.6770, 139.9087],
            ['Gyotoku', '行徳', 35.6810, 139.9173],
            ['Myoden', '妙典', 35.6835, 139.9266],
            ['Baraki-nakayama', '原木中山', 35.6912, 139.9355],
            ['Nishi-funabashi', '西船橋', 35.7077, 139.9469]
        ]
    },
    {
        id: 'C', letter: 'C', name: 'Chiyoda Line', nameJp: '千代田線',
        color: '#00BB85', operator: 'metro', elevation: -6,
        stations: [
            ['Yoyogi-uehara', '代々木上原', 35.6688, 139.6776],
            ['Yoyogi-koen', '代々木公園', 35.6716, 139.6905],
            ['Meiji-jingumae', '明治神宮前', 35.6700, 139.7028],
            ['Omote-sando', '表参道', 35.6655, 139.7126],
            ['Nogizaka', '乃木坂', 35.6664, 139.7268],
            ['Akasaka', '赤坂', 35.6741, 139.7370],
            ['Kokkai-gijidomae', '国会議事堂前', 35.6738, 139.7444],
            ['Kasumigaseki', '霞ケ関', 35.6736, 139.7521],
            ['Hibiya', '日比谷', 35.6743, 139.7600],
            ['Nijubashimae', '二重橋前', 35.6800, 139.7637],
            ['Otemachi', '大手町', 35.6847, 139.7665],
            ['Shin-ochanomizu', '新御茶ノ水', 35.6963, 139.7670],
            ['Yushima', '湯島', 35.7077, 139.7686],
            ['Nezu', '根津', 35.7203, 139.7670],
            ['Sendagi', '千駄木', 35.7281, 139.7657],
            ['Nishi-nippori', '西日暮里', 35.7322, 139.7667],
            ['Machiya', '町屋', 35.7388, 139.7815],
            ['Kita-senju', '北千住', 35.7497, 139.8050],
            ['Ayase', '綾瀬', 35.7625, 139.8253],
            ['Kita-ayase', '北綾瀬', 35.7747, 139.8298]
        ]
    },
    {
        id: 'Y', letter: 'Y', name: 'Yurakucho Line', nameJp: '有楽町線',
        color: '#C1A470', operator: 'metro', elevation: 12,
        stations: [
            ['Wakoshi', '和光市', 35.7860, 139.6068],
            ['Chikatetsu-narimasu', '地下鉄成増', 35.7763, 139.6326],
            ['Chikatetsu-akatsuka', '地下鉄赤塚', 35.7747, 139.6473],
            ['Heiwadai', '平和台', 35.7682, 139.6622],
            ['Hikawadai', '氷川台', 35.7625, 139.6735],
            ['Kotake-mukaihara', '小竹向原', 35.7506, 139.6822],
            ['Senkawa', '千川', 35.7421, 139.6940],
            ['Kanamecho', '要町', 35.7345, 139.7027],
            ['Ikebukuro', '池袋', 35.7295, 139.7109],
            ['Higashi-ikebukuro', '東池袋', 35.7297, 139.7203],
            ['Gokokuji', '護国寺', 35.7193, 139.7244],
            ['Edogawabashi', '江戸川橋', 35.7104, 139.7393],
            ['Iidabashi', '飯田橋', 35.7019, 139.7449],
            ['Ichigaya', '市ケ谷', 35.6913, 139.7355],
            ['Kojimachi', '麹町', 35.6843, 139.7383],
            ['Nagatacho', '永田町', 35.6786, 139.7407],
            ['Sakuradamon', '桜田門', 35.6771, 139.7522],
            ['Yurakucho', '有楽町', 35.6750, 139.7634],
            ['Ginza-itchome', '銀座一丁目', 35.6740, 139.7679],
            ['Shintomicho', '新富町', 35.6701, 139.7733],
            ['Tsukishima', '月島', 35.6655, 139.7841],
            ['Toyosu', '豊洲', 35.6549, 139.7960],
            ['Tatsumi', '辰巳', 35.6477, 139.8158],
            ['Shin-kiba', '新木場', 35.6457, 139.8273]
        ]
    },
    {
        id: 'Z', letter: 'Z', name: 'Hanzomon Line', nameJp: '半蔵門線',
        color: '#8F76D6', operator: 'metro', elevation: -9,
        stations: [
            ['Shibuya', '渋谷', 35.6580, 139.7016],
            ['Omote-sando', '表参道', 35.6655, 139.7126],
            ['Aoyama-itchome', '青山一丁目', 35.6727, 139.7240],
            ['Nagatacho', '永田町', 35.6786, 139.7407],
            ['Hanzomon', '半蔵門', 35.6837, 139.7434],
            ['Kudanshita', '九段下', 35.6957, 139.7521],
            ['Jimbocho', '神保町', 35.6957, 139.7577],
            ['Otemachi', '大手町', 35.6847, 139.7665],
            ['Mitsukoshimae', '三越前', 35.6856, 139.7733],
            ['Suitengumae', '水天宮前', 35.6826, 139.7853],
            ['Kiyosumi-shirakawa', '清澄白河', 35.6810, 139.7993],
            ['Sumiyoshi', '住吉', 35.6885, 139.8161],
            ['Kinshicho', '錦糸町', 35.6968, 139.8141],
            ['Oshiage', '押上', 35.7102, 139.8136]
        ]
    },
    {
        id: 'N', letter: 'N', name: 'Namboku Line', nameJp: '南北線',
        color: '#00AC9B', operator: 'metro', elevation: 15,
        stations: [
            ['Meguro', '目黒', 35.6339, 139.7158],
            ['Shirokanedai', '白金台', 35.6376, 139.7268],
            ['Shirokane-takanawa', '白金高輪', 35.6432, 139.7344],
            ['Azabu-juban', '麻布十番', 35.6555, 139.7363],
            ['Roppongi-itchome', '六本木一丁目', 35.6650, 139.7400],
            ['Tameike-sanno', '溜池山王', 35.6735, 139.7416],
            ['Nagatacho', '永田町', 35.6786, 139.7407],
            ['Yotsuya', '四ツ谷', 35.6862, 139.7305],
            ['Ichigaya', '市ケ谷', 35.6913, 139.7355],
            ['Iidabashi', '飯田橋', 35.7019, 139.7449],
            ['Korakuen', '後楽園', 35.7075, 139.7515],
            ['Todaimae', '東大前', 35.7187, 139.7563],
            ['Hon-komagome', '本駒込', 35.7283, 139.7475],
            ['Komagome', '駒込', 35.7363, 139.7474],
            ['Nishigahara', '西ヶ原', 35.7458, 139.7405],
            ['Oji', '王子', 35.7528, 139.7385],
            ['Oji-kamiya', '王子神谷', 35.7637, 139.7333],
            ['Shimo', '志茂', 35.7707, 139.7253],
            ['Akabane-iwabuchi', '赤羽岩淵', 35.7836, 139.7222]
        ]
    },
    {
        id: 'F', letter: 'F', name: 'Fukutoshin Line', nameJp: '副都心線',
        color: '#9C5E31', operator: 'metro', elevation: -12,
        stations: [
            ['Wakoshi', '和光市', 35.7860, 139.6068],
            ['Chikatetsu-narimasu', '地下鉄成増', 35.7763, 139.6326],
            ['Chikatetsu-akatsuka', '地下鉄赤塚', 35.7747, 139.6473],
            ['Heiwadai', '平和台', 35.7682, 139.6622],
            ['Hikawadai', '氷川台', 35.7625, 139.6735],
            ['Kotake-mukaihara', '小竹向原', 35.7506, 139.6822],
            ['Senkawa', '千川', 35.7421, 139.6940],
            ['Kanamecho', '要町', 35.7345, 139.7027],
            ['Ikebukuro', '池袋', 35.7295, 139.7109],
            ['Zoshigaya', '雑司が谷', 35.7220, 139.7153],
            ['Nishi-waseda', '西早稲田', 35.7077, 139.7160],
            ['Higashi-shinjuku', '東新宿', 35.6973, 139.7081],
            ['Shinjuku-sanchome', '新宿三丁目', 35.6904, 139.7053],
            ['Kita-sando', '北参道', 35.6790, 139.7068],
            ['Meiji-jingumae', '明治神宮前', 35.6700, 139.7028],
            ['Shibuya', '渋谷', 35.6580, 139.7016]
        ]
    },
    // ============ TOEI SUBWAY ============
    {
        id: 'A', letter: 'A', name: 'Asakusa Line', nameJp: '浅草線',
        color: '#E85298', operator: 'toei', elevation: 18,
        stations: [
            ['Nishi-magome', '西馬込', 35.5784, 139.7080],
            ['Magome', '馬込', 35.5867, 139.7138],
            ['Nakanobu', '中延', 35.6027, 139.7187],
            ['Togoshi', '戸越', 35.6097, 139.7211],
            ['Gotanda', '五反田', 35.6258, 139.7239],
            ['Takanawadai', '高輪台', 35.6346, 139.7327],
            ['Sengakuji', '泉岳寺', 35.6402, 139.7398],
            ['Mita', '三田', 35.6477, 139.7472],
            ['Daimon', '大門', 35.6584, 139.7549],
            ['Shimbashi', '新橋', 35.6663, 139.7585],
            ['Higashi-ginza', '東銀座', 35.6691, 139.7661],
            ['Takaracho', '宝町', 35.6760, 139.7724],
            ['Nihombashi', '日本橋', 35.6822, 139.7740],
            ['Ningyocho', '人形町', 35.6856, 139.7833],
            ['Higashi-nihombashi', '東日本橋', 35.6914, 139.7862],
            ['Asakusabashi', '浅草橋', 35.6987, 139.7872],
            ['Kuramae', '蔵前', 35.7050, 139.7910],
            ['Asakusa', '浅草', 35.7106, 139.7976],
            ['Honjo-azumabashi', '本所吾妻橋', 35.7139, 139.8050],
            ['Oshiage', '押上', 35.7102, 139.8136]
        ]
    },
    {
        id: 'I', letter: 'I', name: 'Mita Line', nameJp: '三田線',
        color: '#006AB8', operator: 'toei', elevation: -15,
        stations: [
            ['Meguro', '目黒', 35.6339, 139.7158],
            ['Shirokanedai', '白金台', 35.6376, 139.7268],
            ['Shirokane-takanawa', '白金高輪', 35.6432, 139.7344],
            ['Mita', '三田', 35.6477, 139.7472],
            ['Shibakoen', '芝公園', 35.6555, 139.7510],
            ['Onarimon', '御成門', 35.6606, 139.7521],
            ['Uchisaiwaicho', '内幸町', 35.6691, 139.7546],
            ['Hibiya', '日比谷', 35.6743, 139.7600],
            ['Otemachi', '大手町', 35.6847, 139.7665],
            ['Jimbocho', '神保町', 35.6957, 139.7577],
            ['Suidobashi', '水道橋', 35.7019, 139.7544],
            ['Kasuga', '春日', 35.7088, 139.7522],
            ['Hakusan', '白山', 35.7222, 139.7522],
            ['Sengoku', '千石', 35.7300, 139.7405],
            ['Sugamo', '巣鴨', 35.7335, 139.7393],
            ['Nishi-sugamo', '西巣鴨', 35.7400, 139.7327],
            ['Shin-itabashi', '新板橋', 35.7461, 139.7220],
            ['Itabashi-kuyakushomae', '板橋区役所前', 35.7515, 139.7099],
            ['Itabashi-honcho', '板橋本町', 35.7592, 139.7019],
            ['Motohasunuma', '本蓮沼', 35.7660, 139.6981],
            ['Shimura-sakaue', '志村坂上', 35.7710, 139.6912],
            ['Shimura-sanchome', '志村三丁目', 35.7770, 139.6837],
            ['Hasune', '蓮根', 35.7818, 139.6796],
            ['Nishidai', '西台', 35.7860, 139.6741],
            ['Takashimadaira', '高島平', 35.7912, 139.6701],
            ['Shin-takashimadaira', '新高島平', 35.7920, 139.6612],
            ['Nishi-takashimadaira', '西高島平', 35.7920, 139.6492]
        ]
    },
    {
        id: 'S', letter: 'S', name: 'Shinjuku Line', nameJp: '新宿線',
        color: '#6CBB5A', operator: 'toei', elevation: 21,
        stations: [
            ['Shinjuku', '新宿', 35.6896, 139.7006],
            ['Shinjuku-sanchome', '新宿三丁目', 35.6904, 139.7053],
            ['Akebonobashi', '曙橋', 35.6914, 139.7256],
            ['Ichigaya', '市ケ谷', 35.6913, 139.7355],
            ['Kudanshita', '九段下', 35.6957, 139.7521],
            ['Jimbocho', '神保町', 35.6957, 139.7577],
            ['Ogawamachi', '小川町', 35.6948, 139.7669],
            ['Iwamotocho', '岩本町', 35.6952, 139.7782],
            ['Bakuro-yokoyama', '馬喰横山', 35.6929, 139.7846],
            ['Hamacho', '浜町', 35.6868, 139.7882],
            ['Morishita', '森下', 35.6868, 139.7984],
            ['Kikukawa', '菊川', 35.6918, 139.8076],
            ['Sumiyoshi', '住吉', 35.6885, 139.8161],
            ['Nishi-ojima', '西大島', 35.6862, 139.8273],
            ['Ojima', '大島', 35.6852, 139.8336],
            ['Higashi-ojima', '東大島', 35.6837, 139.8443],
            ['Funabori', '船堀', 35.6843, 139.8587],
            ['Ichinoe', '一之江', 35.6863, 139.8730],
            ['Mizue', '瑞江', 35.6921, 139.8884],
            ['Shinozaki', '篠崎', 35.6987, 139.9024],
            ['Motoyawata', '本八幡', 35.7218, 139.9282]
        ]
    },
    {
        id: 'E', letter: 'E', name: 'Oedo Line', nameJp: '大江戸線',
        color: '#B6007A', operator: 'toei', elevation: -18,
        stations: [
            ['Hikarigaoka', '光が丘', 35.7635, 139.6286],
            ['Nerima-kasugacho', '練馬春日町', 35.7470, 139.6398],
            ['Toshimaen', '豊島園', 35.7396, 139.6481],
            ['Nerima', '練馬', 35.7383, 139.6537],
            ['Shin-egota', '新江古田', 35.7350, 139.6680],
            ['Ochiai-minami-nagasaki', '落合南長崎', 35.7237, 139.6843],
            ['Nakai', '中井', 35.7105, 139.6918],
            ['Higashi-nakano', '東中野', 35.7060, 139.6864],
            ['Nakano-sakaue', '中野坂上', 35.6975, 139.6814],
            ['Nishi-shinjuku-gochome', '西新宿五丁目', 35.6907, 139.6868],
            ['Tochomae', '都庁前', 35.6905, 139.6925],
            ['Shinjuku-nishiguchi', '新宿西口', 35.6938, 139.6987],
            ['Higashi-shinjuku', '東新宿', 35.6973, 139.7081],
            ['Wakamatsu-kawada', '若松河田', 35.6961, 139.7194],
            ['Ushigome-yanagicho', '牛込柳町', 35.6987, 139.7273],
            ['Ushigome-kagurazaka', '牛込神楽坂', 35.7049, 139.7340],
            ['Iidabashi', '飯田橋', 35.7019, 139.7449],
            ['Kasuga', '春日', 35.7088, 139.7522],
            ['Hongo-sanchome', '本郷三丁目', 35.7079, 139.7600],
            ['Ueno-okachimachi', '上野御徒町', 35.7077, 139.7745],
            ['Shin-okachimachi', '新御徒町', 35.7083, 139.7842],
            ['Kuramae', '蔵前', 35.7050, 139.7910],
            ['Ryogoku', '両国', 35.6960, 139.7918],
            ['Morishita', '森下', 35.6868, 139.7984],
            ['Kiyosumi-shirakawa', '清澄白河', 35.6810, 139.7993],
            ['Monzen-nakacho', '門前仲町', 35.6716, 139.7959],
            ['Tsukishima', '月島', 35.6655, 139.7841],
            ['Kachidoki', '勝どき', 35.6589, 139.7787],
            ['Tsukijishijo', '築地市場', 35.6651, 139.7704],
            ['Shiodome', '汐留', 35.6638, 139.7625],
            ['Daimon', '大門', 35.6584, 139.7549],
            ['Akabanebashi', '赤羽橋', 35.6549, 139.7456],
            ['Azabu-juban', '麻布十番', 35.6555, 139.7363],
            ['Roppongi', '六本木', 35.6627, 139.7316],
            ['Aoyama-itchome', '青山一丁目', 35.6727, 139.7240],
            ['Kokuritsu-kyogijo', '国立競技場', 35.6790, 139.7148],
            ['Yoyogi', '代々木', 35.6831, 139.7022],
            ['Shinjuku', '新宿', 35.6896, 139.7006],
            ['Tochomae', '都庁前', 35.6905, 139.6925]
        ]
    }
];

// Project lat/lng to local 3D coordinates (in scene units).
// 1 scene unit ≈ 100 m. North = -z, East = +x.
const SCALE = 1110; // 1 deg ≈ 111 km / 100 m per unit -> 1110 units per degree of latitude
const LAT_RAD = TOKYO_CENTER.lat * Math.PI / 180;

export function project(lat, lng) {
    const x = (lng - TOKYO_CENTER.lng) * Math.cos(LAT_RAD) * SCALE;
    const z = -(lat - TOKYO_CENTER.lat) * SCALE;
    return { x, z };
}

// Build a flat list of unique stations (interchange-aware) keyed by name.
export function buildStationIndex(lines) {
    const map = new Map();
    for (const line of lines) {
        for (const [nameEn, nameJp, lat, lng] of line.stations) {
            const key = nameEn;
            if (!map.has(key)) {
                const { x, z } = project(lat, lng);
                map.set(key, {
                    name: nameEn,
                    nameJp,
                    lat, lng,
                    x, z,
                    lines: []
                });
            }
            map.get(key).lines.push({
                id: line.id,
                letter: line.letter,
                name: line.name,
                nameJp: line.nameJp,
                color: line.color,
                elevation: line.elevation
            });
        }
    }
    return map;
}
