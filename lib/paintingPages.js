// Content for the public painting pages (/paintings/<slug> and
// /zh/paintings/<slug>). Names, dynasties and figure descriptions come from
// lib/paintings.js, the same data the app uses; this file adds the URL slug,
// a short factual intro and where each painting is held.
//
// Keep it factual. Where the app's dating and a museum's dating differ (some
// of these are later copies of Tang compositions), say so on the page.

import { PAINTINGS } from './paintings';

export const SITE_URL = 'https://ruhua.vercel.app';
// Campaign link (ct=website) so App Store Connect can count installs that came
// from this site: Analytics -> Acquisition -> Campaigns.
export const APP_STORE_URL = 'https://apps.apple.com/app/apple-store/id6788152543?pt=128496798&ct=website&mt=8';
export const APP_STORE_ID = '6788152543';
// Share image for pages without a painting of their own (selfie -> portrait -> painting).
export const OG_IMAGE = SITE_URL + '/press/before-after.jpg';

// schema.org MobileApplication, for the homepage and the painting index.
export const APP_JSON_LD = {
  '@context': 'https://schema.org',
  '@type': 'MobileApplication',
  name: 'RuHua: Chinese Painting Selfie',
  alternateName: ['RuHua', '入画', 'RuHua · 入画'],
  operatingSystem: 'iOS',
  applicationCategory: 'PhotographyApplication',
  description: 'RuHua turns one selfie into a gongbi (fine-brush) portrait and places you inside a classical Chinese painting as one of its figures: 17 paintings and 64 characters from the Tang to the Qing, including side-facing figures. Free to try on iPhone and iPad.',
  url: SITE_URL,
  downloadUrl: APP_STORE_URL,
  image: OG_IMAGE,
  offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: 'Emma', url: 'https://emma-builds.vercel.app' },
};

const PAGES = {
  hanxizai: {
    slug: 'night-revels-of-han-xizai',
    artistEn: 'Attributed to Gu Hongzhong', artistZh: '传顾闳中',
    width: 1547, height: 1200,
    museumEn: 'Palace Museum, Beijing',
    museumZh: '北京故宫博物院',
    introEn: [
      'The Night Revels of Han Xizai is a long handscroll in ink and color on silk, credited to Gu Hongzhong, a court painter of the Southern Tang kingdom in the 10th century. The scroll that survives today is generally thought to be a Song dynasty copy of his work.',
      'The story told about it since the Song dynasty goes like this: Han Xizai (902–970) was a senior official whom the last Southern Tang ruler, Li Yu, wanted to appoint as chief minister. Han spent his nights throwing parties instead. Li Yu sent Gu Hongzhong to attend one and paint what he saw.',
      'The scroll runs through five scenes divided by screens: a pipa recital, a dance where Han himself beats the drum, a break where he rests, a wind ensemble, and guests leaving. The figures in RuHua come from the opening scene, the pipa recital.',
    ],
    introZh: [
      '《韩熙载夜宴图》是绢本设色长卷，传为五代南唐画院画家顾闳中所作。现存的这一卷，一般认为是宋代摹本。',
      '自宋代起流传的说法是：南唐后主李煜想任用韩熙载（902–970）为相，韩熙载却终日在家中夜宴。李煜便派顾闳中前去赴宴，把所见画了下来。',
      '全卷以屏风隔出五段：听乐、观舞、歇息、清吹、送别。观舞一段里，韩熙载亲自击鼓。入画里的人物取自第一段“听乐”，也就是琵琶演奏那一幕。',
    ],
  },
  gongle: {
    slug: 'court-ladies-making-music',
    width: 4000, height: 2802,
    museumEn: 'National Palace Museum, Taipei',
    museumZh: '台北故宫博物院',
    introEn: [
      'Court Ladies Making Music (Gongle tu) is a hanging scroll in ink and color on silk by an unknown Tang dynasty painter, usually dated to the 9th century. It has no signature; the style is close to court-lady painters like Zhang Xuan and Zhou Fang.',
      'Ten women sit around a large table. Some drink from bowls (whether it is tea or wine is still argued about), and four of them play the pipa, guzheng, sheng and a reed pipe. Two attendants stand nearby, one of them keeping time with wooden clappers. There is even a small dog asleep under the table.',
    ],
    introZh: [
      '《宫乐图》为绢本设色立轴，唐代佚名画家所作，一般定为九世纪。画上没有作者款识，风格接近张萱、周昉一路的仕女画。',
      '十位宫中女子围坐在一张大案旁，有人捧碗饮啜（喝的是茶还是酒，至今仍有争论），有四人分别奏琵琶、古筝、笙与胡笳。旁边站着两名侍女，其中一人执拍板击节。案下还卧着一只小狗。',
    ],
  },
  daolian: {
    slug: 'court-ladies-preparing-silk',
    artistEn: 'After Zhang Xuan; copy attributed to Emperor Huizong', artistZh: '张萱原作，传宋徽宗摹',
    width: 6819, height: 1500,
    museumEn: 'Museum of Fine Arts, Boston',
    museumZh: '美国波士顿美术馆',
    introEn: [
      'Court Ladies Preparing Newly Woven Silk (Daolian tu) is a handscroll in ink and color on silk. The original was painted by Zhang Xuan, a Tang court painter of the 8th century, and is lost. The version that survives is a Song dynasty copy traditionally attributed to Emperor Huizong.',
      'It shows the steps of finishing a bolt of silk in three groups: women pounding the silk with long pestles, women sewing and working the thread, and women stretching the cloth and ironing it with a pan of hot coals. A small girl ducks underneath the silk as it is pulled tight.',
    ],
    introZh: [
      '《捣练图》为绢本设色长卷。原作出自唐代宫廷画家张萱之手，已经失传；传世的这一卷是宋代摹本，传为宋徽宗所摹。',
      '画面分三组，表现新织的绢帛加工的过程：执杵捣练、理线缝制、抻绢熨烫。熨烫用的是盛着炭火的熨斗。绢被拉紧时，一个小女孩正从下面钻过去。',
    ],
  },
  guoguo: {
    slug: 'lady-guoguos-spring-outing',
    artistEn: 'After Zhang Xuan; Northern Song copy', artistZh: '张萱原作，北宋摹本',
    width: 6428, height: 1961,
    museumEn: 'Liaoning Provincial Museum, Shenyang',
    museumZh: '辽宁省博物馆',
    creditEn: 'The later colophon on the left of the scroll is not shown',
    creditZh: '卷尾后人题跋未包含在内',
    introEn: [
      "Lady Guoguo's Spring Outing (Guoguo furen youchun tu) is a handscroll in ink and color on silk. The original was painted by Zhang Xuan, a Tang court painter of the 8th century, and is lost. The scroll that survives is a Northern Song court copy; an inscription at its start, traditionally read as the Jin emperor Zhangzong's, says it was copied after Zhang Xuan.",
      'Lady Guoguo was an elder sister of Yang Guifei, the favorite consort of Emperor Xuanzong, and was famous for her beauty and extravagance. Du Fu wrote about the Yang sisters riding out by the Qujiang river in spring in his poem "Beautiful Women" (Liren xing).',
      'Nine riders on eight horses move from left to right across a blank ground; an older woman at the back carries a small child. The usual reading is that the two ladies riding side by side in the middle are Lady Guoguo and her sister Lady Han, but some scholars argue that Lady Guoguo is the rider in men\'s clothes on the black horse near the front. RuHua uses the usual reading.',
    ],
    introZh: [
      '《虢国夫人游春图》为绢本设色长卷。原作出自唐代宫廷画家张萱之手，已经失传；传世的这一卷是北宋宫廷摹本，卷首题“天水摹张萱虢国夫人游春图”，旧说为金章宗所题。',
      '虢国夫人是唐玄宗宠妃杨贵妃的姐姐，以美貌和奢华闻名。杜甫《丽人行》写的就是杨氏姐妹春日在曲江边出游的情形。',
      '画中八匹马、九个人，自左向右行进，背景不着一笔；队伍后方一位年长妇人怀里抱着小孩。一般认为队伍中间并辔而行的两位贵妇是虢国夫人和韩国夫人，也有学者认为前面骑黑马、身着男装的那位才是虢国夫人。入画采用通常的说法。',
    ],
  },
  yinger: {
    slug: 'palace-ladies-with-children',
    dateEn: 'Tang style · this scroll c. 11th century (Northern Song)', dateZh: '唐代样式 · 此卷约11世纪（北宋）',
    width: 4000, height: 2276,
    museumEn: 'The Metropolitan Museum of Art, New York',
    museumZh: '美国大都会艺术博物馆',
    introEn: [
      'This handscroll is catalogued by The Met as Palace Ladies Bathing Children. It was once attributed to Zhou Fang, the Tang painter best known for court ladies, but the museum now lists the artist as unidentified and dates the scroll to around the 11th century, most likely a Northern Song copy of a Tang-style composition. RuHua groups it with its Tang paintings because of that style.',
      'Women of the inner palace look after small children: one carries a child on her back, others watch toddlers walk and crawl. The figures are set against a blank background, which is typical of Tang court-lady scenes. The Met has released the image into the public domain.',
    ],
    introZh: [
      '这卷画在大都会艺术博物馆的著录名为《戏婴图》（Palace Ladies Bathing Children）。旧传为唐代仕女画家周昉所作，但博物馆现将作者列为佚名，年代定在约十一世纪，大概是北宋时依唐代样式摹绘的。入画因其风格把它归在唐代画作中。',
      '画中是内廷女子照看幼儿的情景：有人背着孩子，有人看着孩子学步、爬行。人物之外不画背景，这是唐代仕女画常见的处理。大都会已将该图像以公有领域方式开放。',
    ],
  },
  tiaoqin: {
    slug: 'ladies-tuning-the-lute',
    artistEn: 'After Zhou Fang', artistZh: '依周昉画稿',
    dateEn: 'Tang composition · this version 12th century', dateZh: '唐代画稿 · 此本12世纪',
    width: 3934, height: 1500,
    museumEn: 'Nelson-Atkins Museum of Art, Kansas City',
    museumZh: '美国纳尔逊-阿特金斯艺术博物馆',
    introEn: [
      'Ladies Tuning the Lute and Sipping Tea (Tiaoqin chuoming tu) is a handscroll in ink and color on silk, painted after the Tang artist Zhou Fang. The Nelson-Atkins, which owns it, catalogues it as Palace Ladies Tuning the Lute and dates this version to the 12th century.',
      'Three women sit in a garden with two maids standing by. One tunes a qin, the seven-string zither, while another sits back and sips tea. There is almost nothing else in the picture, which is part of its point: a slow, quiet afternoon with nothing to do.',
    ],
    introZh: [
      '《调琴啜茗图》为绢本设色长卷，依唐代画家周昉的画稿所作。藏家纳尔逊-阿特金斯艺术博物馆将其著录为 Palace Ladies Tuning the Lute，并把这一本的年代定在十二世纪。',
      '园中坐着三位女子，旁边站着两名侍女。一人在调琴弦，一人倚坐着喝茶。画面几乎再无别物，要表现的正是那种无所事事的、慢悠悠的午后。',
    ],
  },
  huishan: {
    slug: 'court-ladies-with-fans',
    artistEn: 'Attributed to Zhou Fang', artistZh: '传周昉',
    width: 8695, height: 1500,
    museumEn: 'Palace Museum, Beijing',
    museumZh: '北京故宫博物院',
    introEn: [
      'Court Ladies Waving Fans (Huishan shinü tu) is a handscroll in ink and color on silk attributed to Zhou Fang, who painted in the late 8th century and is the name most closely tied to Tang paintings of court women.',
      'More than a dozen women pass a summer day in the palace: resting with round fans, carrying a vase, working at an embroidery frame, sitting idle. They are richly dressed and look bored or a little sad, and that mood is what the painting is usually remembered for.',
    ],
    introZh: [
      '《挥扇仕女图》为绢本设色长卷，传为周昉所作。周昉活跃于八世纪后期，是与唐代仕女画联系最紧密的名字。',
      '十几位宫中女子在夏日里打发时光：执团扇歇息，捧瓶走过，在绣架前做活，或者只是坐着发呆。她们衣饰华丽，神情却多有倦意和愁绪，这幅画最常被人提起的也正是这种气氛。',
    ],
  },
  mingdaidihou_taizu: {
    slug: 'emperor-taizu-and-empress-ma',
    width: 1500, height: 1016,
    museumEn: 'National Palace Museum, Taipei',
    museumZh: '台北故宫博物院',
    introEn: [
      'These two portraits come from an album of half-length portraits of Ming emperors and empresses painted by court artists. In the Qing dynasty the imperial portraits of earlier dynasties were kept in the Nanxun Hall (Nanxundian) of the Forbidden City; the collection is now in Taipei. RuHua shows the emperor\'s and empress\'s portraits side by side.',
      'Zhu Yuanzhang (1328–1398) grew up poor, lost most of his family to famine and plague, and spent time as a monk before joining the rebellions against the Mongol Yuan dynasty. He founded the Ming in 1368 and ruled as the Hongwu Emperor. Empress Ma (1332–1382) was his wife from his rebel days and is remembered for restraining his harsher instincts.',
    ],
    introZh: [
      '这两幅出自明代宫廷画师所绘的《明代帝后半身像》册。清代时，历代帝后像收藏在紫禁城南薰殿，这批画像今藏台北故宫。入画里把帝、后两幅并排展示。',
      '朱元璋（1328–1398）出身贫苦，家人多死于饥荒和瘟疫，他做过和尚，后投身反元义军。1368年建立明朝，年号洪武。马皇后（1332–1382）是他起兵时的结发妻子，史书称她常劝阻太祖的严苛之举。',
    ],
  },
  mingdaidihou_xuanzong: {
    slug: 'emperor-xuanzong-and-empress-sun',
    width: 1500, height: 1016,
    museumEn: 'National Palace Museum, Taipei',
    museumZh: '台北故宫博物院',
    introEn: [
      'From the same album of Ming imperial half-length portraits, once kept in the Nanxun Hall of the Forbidden City and now in Taipei. RuHua shows the two portraits side by side.',
      'Zhu Zhanji (1399–1435) ruled as the Xuande Emperor from 1425. His reign and his father\'s are remembered together as the "Ren–Xuan" period, a stretch of relative peace. He was also a capable painter, and some of his own paintings survive. Empress Sun became empress in 1428, after his first empress was set aside.',
    ],
    introZh: [
      '同样出自原藏紫禁城南薰殿、今藏台北故宫的《明代帝后半身像》册。入画里把两幅并排展示。',
      '朱瞻基（1399–1435）1425年即位，年号宣德。他与父亲明仁宗在位的时期合称“仁宣之治”，是明代较为安定的一段。他本人善画，至今仍有作品传世。孙皇后在1428年原配胡皇后被废之后册立为后。',
    ],
    figures: {
      empress: {
        en: 'Empress Sun, the Xuande Emperor\'s favorite, made empress in 1428. She outlived him by decades and was a powerful figure at court as empress dowager.',
        zh: '宣宗宠爱的孙皇后，1428年册立。宣宗去世后她又活了二十多年，以皇太后身份在宫中颇有分量。',
      },
    },
  },
  mingdaidihou_xiaozong: {
    slug: 'emperor-xiaozong-and-empress-zhang',
    width: 1500, height: 1016,
    museumEn: 'National Palace Museum, Taipei',
    museumZh: '台北故宫博物院',
    introEn: [
      'From the same album of Ming imperial half-length portraits, once kept in the Nanxun Hall of the Forbidden City and now in Taipei. RuHua shows the two portraits side by side.',
      'Zhu Youtang (1470–1505) ruled as the Hongzhi Emperor from 1487. Historians generally rate him as one of the more conscientious Ming rulers, and his reign is often called the Hongzhi Restoration. He is best known for having one wife, Empress Zhang, and no other consorts, which was almost unheard of for an emperor.',
    ],
    introZh: [
      '同样出自原藏紫禁城南薰殿、今藏台北故宫的《明代帝后半身像》册。入画里把两幅并排展示。',
      '朱祐樘（1470–1505）1487年即位，年号弘治。史家一般认为他是明代较勤勉的皇帝之一，其在位时期常被称为“弘治中兴”。他最为人知的一点，是一生只有张皇后一位妻子，没有其他妃嫔，这在历代帝王中极为少见。',
    ],
    figures: {
      emperor: {
        en: 'Zhu Youtang, the Hongzhi Emperor. Hardworking by Ming standards, and unusual among emperors for keeping only one wife.',
        zh: '弘治皇帝朱祐樘。在明代皇帝中算是勤政的，一生只有一位妻子，在帝王中很少见。',
      },
    },
  },
  kulou: {
    slug: 'skeleton-puppet-show',
    width: 1980, height: 2016,
    museumEn: 'Palace Museum, Beijing',
    museumZh: '北京故宫博物院',
    introEn: [
      'The Skeleton Puppet Show (Kulou huanxi tu) is a small round fan painting in ink and color on silk by Li Song (active around 1190–1230), a court painter of the Southern Song dynasty who is said to have started out as a carpenter.',
      'A large skeleton in a gauze cap and robe sits on the ground working a small skeleton marionette. A toddler crawls toward the puppet, and a young woman reaches out to hold him back. Beside a peddler\'s load, a woman nurses a baby. Nobody seems frightened. The painting has no written explanation, and people still argue over what Li Song meant by it; most readings have to do with life and death sitting right next to each other.',
    ],
    introZh: [
      '《骷髅幻戏图》是一幅绢本设色的团扇小品，作者李嵩（约活跃于1190–1230年）是南宋宫廷画家，据说早年做过木工。',
      '一具头戴纱幞、身穿长衫的大骷髅坐在地上，提线操弄一个小骷髅傀儡。一个小孩朝傀儡爬过去，后面的年轻女子伸手要拦。货郎担旁，一位妇人正在给婴儿喂奶。画中没有人显得害怕。画上没有题字解释，李嵩究竟想说什么至今众说纷纭，大多数解读都和生与死近在咫尺有关。',
    ],
    figures: {
      skeleton: {
        en: 'A large skeleton in a gauze cap and robe, sitting on the ground and working a small skeleton marionette on strings.',
        zh: '头戴纱幞、身着长衫的大骷髅，席地而坐，提线操弄小骷髅傀儡。',
      },
    },
  },
  zhongkui_fangxun: {
    slug: 'zhong-kui-by-fang-xun',
    width: 1642, height: 2600,
    museumEn: null,
    museumZh: null,
    introEn: [
      'Zhong Kui is the demon queller of Chinese folklore. The best-known version of his story says Emperor Xuanzong of Tang fell ill and dreamed that a large, ugly man in an official\'s cap caught and ate a demon that had been tormenting him. The man said he was Zhong Kui, a scholar who had failed the imperial exams and taken his own life. When the emperor woke up he was well, and he had the painter Wu Daozi paint what he had seen. Pictures of Zhong Kui have been hung to keep evil away ever since, especially at New Year and the Dragon Boat Festival.',
      'This version is by Fang Xun (1736–1799), a Qing painter also known for his writing on painting. Instead of fighting, his Zhong Kui seems to be telling off a little demon, who holds out a bowl of wine.',
    ],
    introZh: [
      '钟馗是民间传说中捉鬼的神。流传最广的说法是：唐玄宗患病，梦见一个戴官帽、相貌丑陋的大汉捉住并吃掉了纠缠他的小鬼。大汉自称钟馗，是应举不第、自尽而死的书生。玄宗醒后病愈，命画家吴道子将梦中所见画下。此后人们挂钟馗像驱邪，尤其在新年和端午。',
      '这一幅出自清代画家方薰（1736–1799）之手，他也以画论著称。画中的钟馗没有在捉鬼，倒像在训话，一旁的小鬼捧着一碗酒奉上。',
    ],
  },
  hongli_xuejing: {
    slug: 'qianlong-emperor-enjoying-the-snow',
    artistEn: 'Giuseppe Castiglione, Tang Dai, Chen Mei, Sun Hu, Shen Yuan and Ding Guanpeng',
    artistZh: '郎世宁、唐岱、陈枚、孙祜、沈源、丁观鹏',
    width: 3072, height: 1961,
    museumEn: 'Palace Museum, Beijing',
    museumZh: '北京故宫博物院',
    introEn: [
      'The Qianlong Emperor Enjoying the Snow (Hongli xuejing xingle tu) is a large hanging scroll in ink and color on silk, almost three meters tall, dated 1738, the third year of the Qianlong reign. It was painted jointly by the Italian Jesuit Giuseppe Castiglione and the court painters Tang Dai, Chen Mei, Sun Hu, Shen Yuan and Ding Guanpeng, whose names are written in the lower right corner.',
      'After a snowfall, the young emperor sits in an open pavilion with two consorts behind him, while a crowd of princes plays in the courtyard: rolling a lion out of snow, lighting firecrackers, carrying fruit and branches of plum. Pine, bamboo and plum blossom, the "three friends of winter," frame the scene. The figures in RuHua come from the pavilion and the corridor; the image here is a section of the full scroll.',
    ],
    introZh: [
      '《弘历雪景行乐图》是绢本设色的大幅立轴，高近三米，作于乾隆三年（1738年），由意大利传教士画家郎世宁与宫廷画家唐岱、陈枚、孙祜、沈源、丁观鹏合笔，六人的名字写在画幅右下角。',
      '雪后宫苑，年轻的乾隆帝坐在敞亭中，身后立着两位后妃，皇子们在庭院里嬉戏：堆雪狮、放爆竹、捧果品、折梅枝。松、竹、梅这"岁寒三友"环绕着整个画面。入画里的人物取自亭中和长廊，这里展示的是全图的局部。',
    ],
  },
  dongri_yingxi: {
    slug: 'children-at-play-on-a-winter-day',
    artistEn: 'Attributed to Su Hanchen', artistZh: '传苏汉臣',
    width: 1890, height: 2545,
    museumEn: 'National Palace Museum, Taipei',
    museumZh: '台北故宫博物院',
    // NPM Open Data images are CC BY 4.0 and must credit the museum.
    creditEn: 'Image: National Palace Museum, Taipei (CC BY 4.0), cropped slightly at the top',
    creditZh: '图片：台北故宫博物院（CC BY 4.0），上方略有裁切',
    introEn: [
      'Children at Play on a Winter Day is a hanging scroll in ink and color on silk, traditionally attributed to Su Hanchen, a Song dynasty court painter famous for pictures of children. The attribution is traditional rather than certain; the painting is generally dated to the 12th century.',
      'A girl and her little brother stand in a winter garden, with a rock, bamboo, camellias and a blossoming plum tree behind them. She holds a stick tipped with a peacock feather, he waves a small five-colored flag, and a black-and-white kitten on the ground is the target of both.',
    ],
    introZh: [
      '《冬日婴戏图》为绢本设色立轴，旧传为宋代宫廷画家苏汉臣所作。苏汉臣以画婴戏著称，但这一归属只是旧说，并不确定，一般定为12世纪作品。',
      '冬日庭园里，一对姐弟站在湖石、竹丛、山茶和盛开的梅树下。姐姐手执缀孔雀翎的细杆，弟弟摇着一面五色小旗，两人一起逗弄地上一只黑白相间的小猫。',
    ],
  },
  xueye_fangpu: {
    slug: 'visiting-zhao-pu-on-a-snowy-night',
    width: 2785, height: 1897,
    museumEn: 'Palace Museum, Beijing',
    museumZh: '北京故宫博物院',
    introEn: [
      'Visiting Zhao Pu on a Snowy Night is a hanging scroll in ink and color on silk by Liu Jun, a Ming court painter active around 1475–1505.',
      'It illustrates a story from the History of Song. One night of heavy snow, Zhao Kuangyin, founder of the Song dynasty, turned up unannounced at the door of his adviser Zhao Pu. They sat on cushions on the floor by a charcoal fire, roasting meat, while Zhao Pu\'s wife poured the wine — the emperor greeted her as "sister-in-law" — and they talked through the plan for reuniting the country. In the painting the two men sit by the brazier and the wife stands at the doorway with a tray. The image here is the middle section of the scroll; above and below it are snowy mountains and the emperor\'s waiting attendants.',
    ],
    introZh: [
      '《雪夜访普图》为绢本设色立轴，作者刘俊是明代宫廷画家，约活跃于1475–1505年。',
      '画的是《宋史》里的一段故事：一个大雪夜，宋太祖赵匡胤不期而至，来到重臣赵普家门口。二人在堂中铺褥席地而坐，炽炭烧肉，赵普之妻行酒，太祖称她为"嫂"，君臣围炉商议统一天下的方略。画中二人对坐炉边，赵普之妻捧盘立在门边。这里展示的是画幅中段，上方是雪山，下方是在门外等候的侍从。',
    ],
  },
  hongli_suichao: {
    slug: 'qianlong-emperor-at-new-year',
    artistEn: 'Giuseppe Castiglione, Shen Yuan, Zhou Kun and Ding Guanpeng',
    artistZh: '郎世宁、沈源、周鲲、丁观鹏',
    dateEn: 'c. 1746 (Qing dynasty, Qianlong reign)', dateZh: '约乾隆十一年（1746年）',
    width: 2080, height: 2143,
    museumEn: 'Palace Museum, Beijing',
    museumZh: '北京故宫博物院',
    creditEn: 'The image is a section of the full scroll, which measures 305 × 206 cm',
    creditZh: '这里展示的是全图的局部，原画为 305 × 206 厘米',
    introEn: [
      'The Qianlong Emperor at New Year (Hongli suichao xingle tu) is a hanging scroll in ink and color on silk, about three meters tall. Four court painters signed it: the Italian Jesuit Giuseppe Castiglione, Shen Yuan, Zhou Kun and Ding Guanpeng. The scroll itself carries no date. Scholars connect it with a palace workshop order from 1746, the eleventh year of the Qianlong reign.',
      'The emperor sits on a veranda hung with lanterns and red New Year couplets, his feet by a bronze brazier while a boy stirs the coals. Two older boys stand at his side, one holding a halberd hung with a chime, a visual pun on the Chinese for "good fortune." Behind him are two palace women with long-handled fans.',
      'It belongs to a small group of paintings of Qianlong with children at New Year. The best known is The Qianlong Emperor Enjoying the Snow of 1738, which is also in RuHua. In both, a taller and a smaller boy stand at the emperor\'s side in almost the same pose.',
    ],
    introZh: [
      '《弘历岁朝行乐图》为绢本设色立轴，高约三米。画上有四位宫廷画家的落款：意大利传教士画家郎世宁，以及沈源、周鲲、丁观鹏。画上没有纪年，学者根据清宫造办处档案，推测它就是乾隆十一年（1746年）奉旨绘制的那一幅。',
      '乾隆帝坐在廊下，檐前挂着彩灯，柱上贴着红春联，脚边是一只铜炭盆，一个孩子正蹲着拨火。身旁站着两个大些的孩子，其中一个手持悬磬的长戟，取"吉庆"的谐音。身后是两名手执长柄扇的宫女。',
      '这类描绘乾隆与孩子们过年的画存世有好几幅，最有名的是乾隆三年（1738年）的《弘历雪景行乐图》，入画里也有。两幅画里都有一大一小两个孩子站在乾隆身旁，姿势几乎一样。',
    ],
  },
  hongli_baozhu: {
    slug: 'firecrackers-at-new-year',
    artistEn: 'Giuseppe Castiglione, Shen Yuan, Zhou Kun and Ding Guanpeng',
    artistZh: '郎世宁、沈源、周鲲、丁观鹏',
    dateEn: 'c. 1746 (Qing dynasty, Qianlong reign)', dateZh: '约乾隆十一年（1746年）',
    width: 3000, height: 1500,
    museumEn: 'Palace Museum, Beijing',
    museumZh: '北京故宫博物院',
    creditEn: 'A detail of The Qianlong Emperor at New Year; the full scroll measures 305 × 206 cm',
    creditZh: '《弘历岁朝行乐图》庭院局部，原画为 305 × 206 厘米',
    introEn: [
      'This is not a separate painting. It is the courtyard section of The Qianlong Emperor at New Year, the large scroll signed by Giuseppe Castiglione, Shen Yuan, Zhou Kun and Ding Guanpeng and thought to date from about 1746. RuHua shows it on its own so the children can be seen up close.',
      'In front of the veranda where the emperor sits, a boy in blue reaches out to light a red firecracker with one hand clapped over his ear. Beside him a boy in pink waves a painted toy on a red cord, another arrives with an armful of branches for the brazier, and a fourth carries in a dish of peaches, a symbol of long life.',
      'Firecrackers at New Year are an old custom in China. The Chinese word, baozhu, means "bursting bamboo," from the time when people threw bamboo on the fire to make it crack and scare off evil spirits.',
    ],
    introZh: [
      '这不是一幅单独的画，而是《弘历岁朝行乐图》的庭院部分。原画是一幅大立轴，有郎世宁、沈源、周鲲、丁观鹏四人落款，学者推测约作于乾隆十一年（1746年）。入画把这一段单独展示，是为了看清楚院子里的孩子们。',
      '乾隆帝坐在廊下，院子里一个青衣孩子伸手去点红爆竹，另一只手已经捂住了耳朵。旁边的粉衣孩子举着红绳系的彩饰，一个孩子抱来一把柴枝给炭盆添火，还有一个捧着一盘寓意长寿的桃子走进院来。',
      '新年放爆竹是中国的老习俗。"爆竹"这个名字，来自古人把竹子扔进火里烧出爆裂声、用来驱赶邪祟的做法。',
    ],
  },
};

const DYNASTY_EN = {
  '唐': 'Tang dynasty', '五代': 'Five Dynasties', '宋': 'Song dynasty', '南宋': 'Southern Song dynasty',
  '明': 'Ming dynasty', '清': 'Qing dynasty',
};

export function getPaintingPages() {
  return PAINTINGS.map(p => {
    const page = PAGES[p.id];
    return {
      id: p.id,
      slug: page.slug,
      titleZh: p.title,
      titleEn: p.sub,
      dynastyZh: p.dynasty,
      dynastyEn: DYNASTY_EN[p.dynasty],
      dateEn: page.dateEn ?? p.dynastyFull,
      dateZh: page.dateZh ?? p.dynastyFullZh,
      artistEn: page.artistEn ?? p.artistFull.replace(/^[^A-Za-z]+/, ''),
      artistZh: page.artistZh ?? p.artist,
      museumEn: page.museumEn,
      museumZh: page.museumZh,
      creditEn: page.creditEn ?? null,
      creditZh: page.creditZh ?? null,
      image: p.directImageUrl,
      width: page.width,
      height: page.height,
      introEn: page.introEn,
      introZh: page.introZh,
      figures: p.figures.map(f => ({
        id: f.id,
        nameZh: f.name,
        nameEn: f.nameEn,
        descEn: page.figures?.[f.id]?.en ?? f.descEn,
        descZh: page.figures?.[f.id]?.zh ?? f.descZh,
      })),
    };
  });
}

export function getPaintingPage(slug) {
  return getPaintingPages().find(p => p.slug === slug) ?? null;
}
