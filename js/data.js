// 客語詞彙與創作模板。拼音以四縣腔常見寫法作學習參考，音值可能因地區而異。
export const phoneticEntries = [
  { id: "ngai", hanzi: "𠊎", dialect: "四縣腔", romanization: "ngaiˇ", zhuyin: "ㄞˇ（近似）", pinyin: "ái（近似）", ipa: "[ŋai˧˩]", meaning: "我；第一人稱代詞。", category: "日常問候", note: "ng 起首為鼻音；聲調為低降調。" },
  { id: "ngi", hanzi: "你", dialect: "四縣腔", romanization: "ngiˇ", zhuyin: "ㄋㄧˇ（近似）", pinyin: "nǐ（近似）", ipa: "[ŋi˧˩]", meaning: "你；第二人稱代詞。", category: "日常問候", note: "ng 為舌根鼻音，並非華語的 n。" },
  { id: "he", hanzi: "好", dialect: "四縣腔", romanization: "hoˋ", zhuyin: "ㄏㄛˋ（近似）", pinyin: "hò（近似）", ipa: "[ho˧˥]", meaning: "好、安好；問候時常用。", category: "日常問候", note: "短促清楚地發音，實際調值依語流略變。" },
  { id: "do", hanzi: "多謝", dialect: "四縣腔", romanization: "doˊ ciaˋ", zhuyin: "ㄉㄛˊ ㄑㄧㄚˋ（近似）", pinyin: "duō xiè（近似）", ipa: "[to˧ tɕʰia˧˥]", meaning: "謝謝、感謝。", category: "日常問候", note: "連讀時兩字節奏自然銜接。" },
  { id: "tien", hanzi: "天光", dialect: "四縣腔", romanization: "tienˊ gongˊ", zhuyin: "ㄊㄧㄢˊ ㄍㄨㄥˊ（近似）", pinyin: "tiān guāng（近似）", ipa: "[tʰien˧ koŋ˧]", meaning: "天亮、清晨。", category: "自然景物", note: "兩字皆為平調，適合拉長尾音。" },
  { id: "san", hanzi: "山", dialect: "四縣腔", romanization: "sanˊ", zhuyin: "ㄙㄢˊ（近似）", pinyin: "shān（近似）", ipa: "[san˧]", meaning: "山；也可指山區、山林。", category: "自然景物", note: "以 s 起首，和華語 sh 的舌位不同。" },
  { id: "fung", hanzi: "風", dialect: "四縣腔", romanization: "fungˊ", zhuyin: "ㄈㄨㄥˊ（近似）", pinyin: "fēng（近似）", ipa: "[fuŋ˧]", meaning: "風；可延伸描寫季節與流動。", category: "自然景物", note: "ng 韻尾要保留鼻音，不加額外母音。" },
  { id: "cha", hanzi: "茶", dialect: "四縣腔", romanization: "caˇ", zhuyin: "ㄘㄚˇ（近似）", pinyin: "chá（近似）", ipa: "[tsʰa˧˩]", meaning: "茶；常用來指茶葉或飲茶。", category: "自然景物", note: "送氣音起首，聲調為低降。" },
  { id: "oi", hanzi: "愛", dialect: "四縣腔", romanization: "oiˋ", zhuyin: "ㄛㄧˋ（近似）", pinyin: "ài（近似）", ipa: "[oi˧˥]", meaning: "愛、喜歡；也可表示想要。", category: "情感食物", note: "雙母音由 o 滑向 i，尾音可延長。" },
  { id: "sim", hanzi: "心肝", dialect: "四縣腔", romanization: "simˊ gonˊ", zhuyin: "ㄒㄧㄇˊ ㄍㄢˊ（近似）", pinyin: "xīn gān（近似）", ipa: "[sim˧ kon˧]", meaning: "心肝；親暱稱呼，也指內心。", category: "情感食物", note: "m、n 為鼻音韻尾，收音不要加母音。" },
  { id: "fan", hanzi: "飯", dialect: "四縣腔", romanization: "fanˊ", zhuyin: "ㄈㄢˊ（近似）", pinyin: "fàn（近似）", ipa: "[fan˧]", meaning: "飯、餐食；日常飲食的總稱。", category: "情感食物", note: "平調可穩定落在旋律拍點上。" },
  { id: "tang", hanzi: "甜", dialect: "四縣腔", romanization: "tiamˇ", zhuyin: "ㄊㄧㄚㄇˇ（近似）", pinyin: "tián（近似）", ipa: "[tʰiam˧˩]", meaning: "甜；可形容滋味，也能形容溫暖感受。", category: "情感食物", note: "m 收尾為雙唇鼻音，聲調低降。" }
];

// 每個主題和曲風組合都有內建模板，不需 API 即可在瀏覽器本機生成。
export const songInspirations = [
  { theme: "山城晨景", genre: "民謠吉他", title: "山風吹過个朝晨", mood: "薄霧慢慢散開，熟悉的山路在晨光裡醒來。溫柔、清新，帶一點想家的暖意。", verse: "[Verse]\n天光慢慢照入窗\n山風吹來一陣香\n𠊎行過細細个山路\n聽見鳥仔唱晨光", chorus: "[Chorus]\n山風吹啊吹，吹到心肝肚\n故鄉个聲，陪𠊎行遠路\n若問今朝有麼个好\n有你有山，就係最好", prompt: "Taiwanese Hakka folk acoustic guitar, warm intimate vocal, gentle fingerpicking, soft morning mountain atmosphere, organic percussion, heartfelt storytelling, uplifting chorus, 82 BPM" },
  { theme: "山城晨景", genre: "City Pop", title: "晨光个轉角", mood: "把山城清晨放進輕快都會節拍，陽光、自在，像一場剛開始的散步。", verse: "[Verse]\n天光行過老街脣\n一杯茶香醒醒神\n轉角遇著熟識个人\n笑聲飛過屋瓦頂", chorus: "[Chorus]\n行啊行，行到日頭出\n山个影仔陪𠊎跳舞\n行啊行，心情正恁好\n晨光在這，毋使尋無", prompt: "Taiwanese Hakka city pop, breezy electric piano, clean chorus guitar, groovy bass, light disco drums, nostalgic but bright, youthful lead vocal, catchy singalong hook, 105 BPM" },
  { theme: "茶園風光", genre: "Lo-fi 輕音樂", title: "茶園个風聲", mood: "午後茶園的光影緩緩移動，安靜、清甜，像把時間留在一杯茶裡。", verse: "[Verse]\n茶園青青到山脣\n風來輕輕掀茶塵\n阿婆講起舊時節\n一字一句暖心肝", chorus: "[Chorus]\n茶香飄過山一重\n日頭斜斜照茶叢\n𠊎坐下來聽風聲\n故鄉个歌唱毋煞", prompt: "Taiwanese Hakka lo-fi chill, mellow dusty piano, soft vinyl texture, relaxed brush drums, warm tea garden ambience, intimate understated vocal, reflective and cozy, 72 BPM" },
  { theme: "茶園風光", genre: "民謠吉他", title: "一蕊茶花", mood: "以樸實木吉他描寫茶園與家人的日常，真摯、踏實，帶著土地的香氣。", verse: "[Verse]\n晨早露水在茶葉\n阿姆背影行過田\n一蕊茶花開細細\n香氣留在𠊎身邊", chorus: "[Chorus]\n茶花開，等風來\n山歌唱入雲裡背\n有一條路通屋下\n行幾遠也會轉來", prompt: "Taiwanese Hakka acoustic folk ballad, fingerstyle guitar, natural room sound, sincere warm vocal, imagery of tea fields and family, gentle harmonies, intimate organic production, 78 BPM" },
  { theme: "返鄉心情", genre: "抒情搖滾", title: "轉屋下个路", mood: "走過遠方後回頭看見家門燈火，情緒由克制走向明亮，堅定又感人。", verse: "[Verse]\n行過幾多个城市\n收著行李个心事\n火車行向山个方向\n窗外个雲猶係當時", chorus: "[Chorus]\n𠊎轉來啊，轉來屋下\n熟識个風喊𠊎名字\n這條路行幾遠都無驚\n屋下有燈，心就有所在", prompt: "Taiwanese Hakka emotional pop rock, piano intro building into live drums and electric guitars, expressive heartfelt vocal, homesickness turning into hope, soaring anthemic chorus, cinematic dynamics, 88 BPM" },
  { theme: "夜市美食", genre: "City Pop", title: "夜市个甜甜香", mood: "熱鬧夜市、熟悉攤車與甜甜滋味，俏皮明亮，適合跟著節奏一起哼唱。", verse: "[Verse]\n夜市燈光閃啊閃\n煎台香味行過來\n朋友喊𠊎食一口\n笑聲跟等路擺歸排", chorus: "[Chorus]\n甜甜香，行過街中央\n一碗熱湯一粒糖\n夜市个風吹過面\n今晡日个心情正爽", prompt: "Taiwanese Hakka upbeat city pop, funky bass, bright synth keys, crisp danceable drums, playful conversational vocal, lively night market atmosphere, catchy chorus, colorful 112 BPM" },
  { theme: "返鄉心情", genre: "Lo-fi 輕音樂", title: "行慢兜仔", mood: "夜車窗上的倒影映著故鄉方向，靜靜整理心情，柔和而安心。", verse: "[Verse]\n窗外个燈一蕊一蕊\n熟識个路慢慢近\n收音機播細細聲\n心肝毋再恁悶悶", chorus: "[Chorus]\n行慢兜仔，毋使愁\n風會渡𠊎轉屋下\n遠遠山影在等候\n一聲問好就知影", prompt: "Taiwanese Hakka lo-fi ballad, soft Rhodes piano, muted dusty beat, gentle tape hiss, quiet reflective vocal, late-night train ride mood, comforting and intimate, 68 BPM" },
  { theme: "夜市美食", genre: "民謠吉他", title: "灶下个香味", mood: "用簡單的木吉他唱起家的飯香，溫暖、親切，像有人留了一盞燈。", verse: "[Verse]\n灶下煙霧慢慢升\n飯香鼻著心就安\n一桌人講今晡日\n笑聲比菜還較香", chorus: "[Chorus]\n一碗飯，一蕊心\n等你轉來共下食\n外背世界恁大圈\n屋下个香最毋會停", prompt: "Taiwanese Hakka acoustic singer-songwriter, warm strummed guitar, subtle harmonica, intimate storytelling vocal, home cooking and family table imagery, tender nostalgic mood, organic simple mix, 80 BPM" }
];

export const categories = ["全部", "日常問候", "自然景物", "情感食物"];
export const themes = ["山城晨景", "茶園風光", "返鄉心情", "夜市美食"];
export const genres = ["民謠吉他", "City Pop", "Lo-fi 輕音樂", "抒情搖滾"];
