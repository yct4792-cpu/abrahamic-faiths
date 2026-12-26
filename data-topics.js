// 信仰对比：[主题, 犹太教, 基督教, 回教]，每格 [中,英]
window.COMPARE = [
{g:['信仰核心','Core belief'], rows:[
 [['神','God'],['独一，不可分割（示玛祷文）','Absolutely one (the Shema)'],['独一神，三位一体：父、子、圣灵','One God in three persons: Father, Son, Spirit'],['绝对独一（讨希德），不生不被生','Absolute oneness (tawhid); neither begets nor is begotten']],
 [['圣名／称呼','Name'],['YHWH（不直读），Adonai、HaShem','YHWH (not spoken); Adonai, HaShem'],['神／上帝、主、天父','God, Lord, Father'],['安拉（Allah），99个美名','Allah, with 99 beautiful names']],
 [['关键人物','Central figure'],['摩西（律法）','Moses (the Law)'],['耶稣基督','Jesus Christ'],['穆罕默德（使者，不受崇拜）','Muhammad (messenger, not worshipped)']],
 [['耶稣是谁','Who is Jesus'],['一位犹太教师，非弥赛亚','A Jewish teacher, not the messiah'],['神子、弥赛亚、救主','Son of God, Messiah, saviour'],['大先知、麦西哈，非神子','Great prophet and Messiah, not Son of God']],
 [['弥赛亚','Messiah'],['尚未来临','Yet to come'],['已来并将再来','Came and will return'],['尔撒即麦西哈，将再降临','Isa is the Messiah and will return']],
 [['先知','Prophets'],['传统说48位男先知、7位女先知','Tradition counts 48 prophets and 7 prophetesses'],['旧约先知指向基督','Prophets point to Christ'],['《古兰经》点名25位，穆罕默德为封印','25 named in the Quran; Muhammad the seal']]]},
{g:['人与救赎','Humanity & salvation'], rows:[
 [['人性','Human nature'],['有善恶两种倾向','Good and evil inclinations'],['多数教会：原罪下的堕落','Most churches: fallen, original sin'],['生来纯洁天性（菲特拉）','Born with a pure nature (fitra)']],
 [['得救之道','Way to salvation'],['守约行善、悔改；各民族义人有份于来世','Covenant, good deeds, repentance; righteous Gentiles share the world to come'],['因信基督蒙恩（各派对行为的作用看法不同）','Grace through faith in Christ (churches differ on works)'],['信仰与善行，加安拉的慈悯','Faith and good deeds, with God’s mercy']],
 [['来世','Afterlife'],['观念多样，重今生','Varied; focus on this life'],['天堂、地狱、复活；天主教另有炼狱','Heaven, hell, resurrection; Catholics add purgatory'],['复活、清算、天园与火狱','Resurrection, reckoning, paradise and fire']]]},
{g:['生活与敬拜','Practice & worship'], rows:[
 [['圣日','Holy day'],['安息日（周五日落至周六）','Sabbath (Fri sunset–Sat)'],['星期日（少数派守周六）','Sunday (some keep Saturday)'],['星期五聚礼','Friday congregational prayer']],
 [['每日祈祷','Daily prayer'],['每日三次，面向耶路撒冷','Three times, facing Jerusalem'],['无统一规定；修会有时辰祈祷','No single rule; monastic hours'],['每日五次，面向麦加','Five times, facing Mecca']],
 [['场所','Place'],['会堂（Synagogue）','Synagogue'],['教堂','Church'],['清真寺','Mosque']],
 [['神职','Leaders'],['拉比（教师与律法权威）','Rabbi (teacher and legal authority)'],['神父、牧师、主教','Priest, pastor, bishop'],['伊玛目、学者；无祭司阶层','Imam, scholars; no priesthood']],
 [['饮食','Food'],['洁食 Kashrut：禁猪肉、贝类，肉奶分开','Kashrut: no pork or shellfish; meat and milk apart'],['一般无禁忌；部分教派例外','Generally none, with exceptions'],['清真 Halal：禁猪肉与酒','Halal: no pork or alcohol']],
 [['斋戒','Fasting'],['赎罪日等','Yom Kippur and others'],['大斋期（各派做法不同）','Lent (practice varies)'],['莱麦丹月封斋一个月','The whole month of Ramadan']],
 [['施舍','Giving'],['Tzedakah（义行），传统十分之一','Tzedakah, traditionally a tithe'],['奉献、十一奉献','Offerings and tithes'],['天课（Zakat），常见为2.5%','Zakat, commonly 2.5%']],
 [['朝圣','Pilgrimage'],['古时三大节期上耶路撒冷','Three festivals in Temple times'],['自愿（圣地、罗马等）','Voluntary (Holy Land, Rome)'],['朝觐（哈吉），有能力者一生一次','Hajj once if able']],
 [['入门礼','Entry'],['男婴第八天割礼；13岁成年礼','Circumcision on day 8; bar/bat mitzvah'],['洗礼','Baptism'],['诵清真言；割礼为常行','The shahada; circumcision customary']],
 [['圣像','Images'],['禁止塑像敬拜','No images in worship'],['天主教、东正教用圣像；许多新教不用','Catholic and Orthodox use icons; many Protestants do not'],['不描绘安拉与先知','No depiction of God or prophets']]]}
];
// 经典：[归属, 名称, 语言, 成书, 说明]
window.BOOKS = [
['j',['希伯来圣经 Tanakh','Tanakh (Hebrew Bible)'],['希伯来文、少量亚兰文','Hebrew, some Aramaic'],['约公元前10—2世纪累积','c. 10th–2nd c. BC, cumulatively'],['分《托拉》（摩西五经）、《先知书》、《圣卷》三部，传统算24卷。','Torah, Prophets and Writings; 24 books by Jewish count.'],'Hebrew Bible'],
['j',['塔木德','Talmud'],['希伯来文、亚兰文','Hebrew and Aramaic'],['约200—600年','c. 200–600'],['《密西拿》加上注释（革马拉），是拉比律法与讨论的总汇。','Mishnah plus commentary (Gemara): rabbinic law and debate.'],'Talmud'],
['j',['米德拉什','Midrash'],['希伯来文、亚兰文','Hebrew and Aramaic'],['古典时期起','From late antiquity'],['对经文的故事性、讲道式解释，许多“经外故事”出于此。','Homiletic and narrative interpretation; source of many extra stories.'],'Midrash'],
['c',['旧约','Old Testament'],['原文同上，早期多读希腊译本','As above; early church used Greek'],['同希伯来圣经','As the Hebrew Bible'],['新教39卷；天主教46卷；东正教更多。','Protestants 39 books, Catholics 46, Orthodox more.'],'Old Testament'],
['c',['新约','New Testament'],['希腊文','Greek'],['约50—120年','c. 50–120'],['27卷：四福音、使徒行传、书信、启示录。','27 books: Gospels, Acts, letters, Revelation.'],'New Testament'],
['c',['信经与教父著作','Creeds and Church Fathers'],['希腊文、拉丁文、叙利亚文等','Greek, Latin, Syriac'],['2—8世纪','2nd–8th c.'],['《尼西亚信经》为多数教会共认；传统对各派分量不同。','The Nicene Creed is shared by most churches; tradition weighs differently.'],'Nicene Creed'],
['i',['《古兰经》','Quran'],['阿拉伯文','Arabic'],['610—632年启示，约650年定本','Revealed 610–632; standard c. 650'],['114章。穆斯林视为安拉的原话；译文只算释义。','114 surahs, held to be God’s own words; translations are interpretations.'],'Quran'],
['i',['《圣训》','Hadith'],['阿拉伯文','Arabic'],['8—9世纪汇编定型','Compiled 8th–9th c.'],['先知言行录。逊尼派重《布哈里》《穆斯林》等六大部，什叶派另有汇编。','Sayings and deeds of the Prophet. Sunnis rely on six books led by Bukhari and Muslim; Shia have their own.'],'Hadith'],
['i',['讨拉特、则逋尔、引支勒','Tawrat, Zabur, Injil'],['—','—'],['《古兰经》所提的先前经典','Earlier books named in the Quran'],['分别赐给穆萨、达五德、尔撒。穆斯林认为现存圣经并非原样。','Given to Musa, Dawud and Isa. Muslims hold the present Bible is not the original form.'],'Islamic holy books']
];
// 节日：[归属, 名称, 时间, 纪念什么]
window.FEASTS = [
['j',['逾越节 Pesach','Passover'],['尼散月15日起（约3—4月）','15 Nisan (Mar–Apr)'],['出埃及；吃无酵饼','The Exodus; unleavened bread'],'exodus'],
['j',['七七节 Shavuot','Shavuot'],['逾越节后第50天','50th day after Passover'],['西奈山赐律法；初熟节','Giving of the Torah; first fruits'],'sinai'],
['j',['新年 Rosh Hashanah','Rosh Hashanah'],['提斯利月1日（约9—10月）','1 Tishrei (Sep–Oct)'],['吹羊角号，反省','Ram’s horn and reflection'],'sacrifice'],
['j',['赎罪日 Yom Kippur','Yom Kippur'],['提斯利月10日','10 Tishrei'],['禁食悔罪','Fasting and repentance'],'jonah'],
['j',['住棚节 Sukkot','Sukkot'],['提斯利月15日起','From 15 Tishrei'],['旷野漂流与秋收','Wilderness years and harvest'],'exodus'],
['j',['光明节 Hanukkah','Hanukkah'],['基斯流月25日起（约12月）','From 25 Kislev (Dec)'],['重献圣殿','Rededication of the Temple'],''],
['j',['普珥节 Purim','Purim'],['亚达月14日（约3月）','14 Adar (Mar)'],['以斯帖救族人','Esther saves her people'],''],
['c',['圣诞节','Christmas'],['12月25日（部分东正教会1月7日）','25 Dec (7 Jan in some Orthodox churches)'],['耶稣诞生','Birth of Jesus'],'nativity'],
['c',['受难日','Good Friday'],['复活节前的星期五','Friday before Easter'],['耶稣受难','The crucifixion'],'crucifixion'],
['c',['复活节','Easter'],['春分月圆后的第一个主日（东西算法不同）','First Sunday after the spring full moon (East and West differ)'],['耶稣复活','The resurrection'],'resurrection'],
['c',['升天节','Ascension'],['复活节后第40天','40th day after Easter'],['耶稣升天','Jesus ascends'],'resurrection'],
['c',['五旬节','Pentecost'],['复活节后第50天','50th day after Easter'],['圣灵降临','The Spirit comes'],'babel'],
['i',['开斋节 Hari Raya Aidilfitri','Eid al-Fitr'],['伊斯兰历10月1日','1 Shawwal'],['莱麦丹斋月结束','End of Ramadan'],'revelation'],
['i',['宰牲节（哈芝节）Hari Raya Haji','Eid al-Adha'],['12月10日（伊历）','10 Dhu al-Hijjah'],['易卜拉欣献子的顺服；与朝觐同时','Ibrahim’s obedience; during the Hajj'],'sacrifice'],
['i',['阿舒拉日','Ashura'],['1月10日（伊历）','10 Muharram'],['逊尼：穆萨获救；什叶：哀悼侯赛因','Sunni: Musa’s rescue; Shia: mourning Husayn'],'exodus'],
['i',['圣纪节 Maulidur Rasul','Mawlid'],['3月12日（伊历，逊尼常用）','12 Rabi al-Awwal (common Sunni date)'],['先知诞辰（有些派别不庆祝）','The Prophet’s birth (not observed by all)'],''],
['i',['登霄节','Isra Mi’raj'],['7月27日（伊历，传统）','27 Rajab (traditional)'],['夜行与登霄','Night Journey'],'night']
];
// 派别：[归属, 名称, 人数, 特点, 维基词]
window.SECTS = [
['j',['正统派','Orthodox'],['含现代正统与哈雷迪','Modern Orthodox and Haredi'],['严守律法（哈拉卡），视托拉为神授。','Strict observance of halakha; Torah as revealed.'],'Orthodox Judaism'],
['j',['保守派（Masorti）','Conservative / Masorti'],['美国较多','Mainly in the US'],['承认律法约束力，也容许演变。','Law binds but develops.'],'Conservative Judaism'],
['j',['改革派','Reform'],['美国最大宗派之一','Among the largest in the US'],['重伦理，礼仪律法可取舍。','Ethics first; ritual law is a choice.'],'Reform Judaism'],
['j',['卡拉派、撒玛利亚人','Karaites, Samaritans'],['人数很少','Very small'],['不接受塔木德；撒玛利亚人只认五经。','Reject the Talmud; Samaritans keep only the Pentateuch.'],'Samaritans'],
['c',['天主教','Catholic'],['约13—14亿','c. 1.3–1.4 billion'],['以教宗为首，重圣传与七件圣事。','Led by the Pope; tradition and seven sacraments.'],'Catholic Church'],
['c',['新教','Protestant'],['约数亿至近十亿（统计口径不一）','Several hundred million to near a billion'],['唯独圣经、因信称义；宗派众多。','Scripture alone, justification by faith; many denominations.'],'Protestantism'],
['c',['东正教','Eastern Orthodox'],['约2亿多','c. 220 million'],['各自主教会共融，重礼仪与圣像。','Self-governing churches in communion; liturgy and icons.'],'Eastern Orthodox Church'],
['c',['东方正统教会、东方教会','Oriental Orthodox, Church of the East'],['约6000万；后者数十万','c. 60 million; the latter a few hundred thousand'],['科普特、埃塞俄比亚、亚美尼亚、叙利亚等古老教会。','Ancient Coptic, Ethiopian, Armenian, Syriac churches.'],'Oriental Orthodox Churches'],
['i',['逊尼派','Sunni'],['约85—90%','c. 85–90%'],['重圣训与公议；四大教法学派（马来西亚主要为沙斐仪派）。','Hadith and consensus; four law schools (Malaysia mainly Shafi’i).'],'Sunni Islam'],
['i',['什叶派','Shia'],['约10—15%','c. 10–15%'],['认为阿里及其后裔为合法领袖（伊玛目）。','Ali and his descendants are the rightful Imams.'],'Shia Islam'],
['i',['伊巴德派','Ibadi'],['阿曼为主','Mainly Oman'],['早期独立支派。','An early separate school.'],'Ibadi Islam'],
['i',['苏非主义（非独立派别）','Sufism (not a sect)'],['跨派别','Across branches'],['重内心修行与记主。','Inner devotion and remembrance.'],'Sufism']
];
// 圣地与地图：[id, 归属, 名称, 经度, 纬度, 说明, 维基词, 图片条目(英), 回教地点=1]
window.PLACES = [
['jerusalem','jci',['耶路撒冷','Jerusalem'],35.23,31.78,['西墙（圣殿遗址）、圣墓教堂、阿克萨清真寺与圆顶清真寺都在老城一带。三教最敏感也最神圣的地方。','Western Wall, Church of the Holy Sepulchre, al-Aqsa and Dome of the Rock, all in the Old City: the most sacred and sensitive place.'],'Jerusalem','Western Wall',0],
['mecca','i',['麦加','Mecca'],39.83,21.42,['天房所在，朝觐中心，非穆斯林不得进入。','Home of the Kaaba and the Hajj; closed to non-Muslims.'],'Mecca','Great Mosque of Mecca',1],
['medina','i',['麦地那','Medina'],39.61,24.47,['先知寺与先知墓；迁徙目的地。','The Prophet’s Mosque and tomb; goal of the Hijra.'],'Medina','Al-Masjid an-Nabawi',1],
['hebron','jci',['希伯仑','Hebron'],35.11,31.52,['麦比拉洞／易卜拉欣清真寺：传统上的亚伯拉罕、撒拉等墓地。','Cave of Machpelah / Ibrahimi Mosque: traditional tombs of Abraham and Sarah.'],'Cave of the Patriarchs','Cave of the Patriarchs',0],
['bethlehem','c',['伯利恒','Bethlehem'],35.20,31.70,['圣诞教堂；也是传统上大卫的家乡。','Church of the Nativity; also David’s town.'],'Bethlehem','Church of the Nativity',0],
['nazareth','c',['拿撒勒','Nazareth'],35.30,32.70,['耶稣成长地，报喜教堂。','Where Jesus grew up; Basilica of the Annunciation.'],'Nazareth','Basilica of the Annunciation',0],
['sinai','jci',['西奈山（传统地点）','Mount Sinai (traditional)'],33.97,28.54,['传统认定摩西领受律法处，山下有圣凯瑟琳修道院。','Traditional site of the Law; St Catherine’s Monastery below.'],'Mount Sinai','Mount Sinai',0],
['ur','jc',['吾珥','Ur'],46.10,30.96,['《创世记》中亚伯拉罕的出发地（也有人认为在北方）。','Abraham’s starting point in Genesis (some place it further north).'],'Ur','Ur',0],
['harran','jc',['哈兰','Harran'],39.03,36.86,['亚伯拉罕途中停留处。','Where Abraham stopped on the way.'],'Harran','Harran',0],
['shechem','j',['示剑','Shechem'],35.28,32.21,['亚伯拉罕筑坛处；撒玛利亚人的基利心山在旁。','Abraham’s first altar; Samaritan Mount Gerizim nearby.'],'Shechem','Shechem',0],
['babylon','j',['巴比伦','Babylon'],44.42,32.54,['被掳之地，《巴比伦塔木德》产生的地区。','Land of exile and of the Babylonian Talmud.'],'Babylon','Babylon',0],
['nile','jci',['埃及（孟斐斯一带）','Egypt (Memphis region)'],31.25,29.85,['约瑟与摩西故事的舞台。','Setting of the Joseph and Moses stories.'],'Memphis, Egypt','Memphis, Egypt',0],
['rome','c',['罗马（梵蒂冈）','Rome (Vatican)'],12.45,41.90,['彼得与保罗殉道传统；天主教中心。','Traditional martyrdom of Peter and Paul; centre of Catholicism.'],'Vatican City','St. Peter\'s Basilica',0],
['istanbul','ci',['君士坦丁堡／伊斯坦布尔','Constantinople / Istanbul'],28.98,41.01,['东正教普世牧首驻地；奥斯曼都城。','Seat of the Ecumenical Patriarch; Ottoman capital.'],'Istanbul','Hagia Sophia',0],
['damascus','ci',['大马士革','Damascus'],36.29,33.51,['保罗归信处；倭马亚清真寺传为施洗约翰首级所在。','Paul’s conversion; the Umayyad Mosque is said to hold John’s head.'],'Damascus','Umayyad Mosque',1],
['karbala','i',['卡尔巴拉','Karbala'],44.03,32.62,['侯赛因圣陵，什叶派重要朝圣地。','Shrine of Husayn, a major Shia pilgrimage.'],'Karbala','Imam Husayn Shrine',1],
['najaf','i',['纳杰夫','Najaf'],44.33,32.00,['阿里圣陵。','Shrine of Ali.'],'Najaf','Imam Ali Shrine',1],
['wittenberg','c',['维滕贝格','Wittenberg'],12.65,51.87,['宗教改革起点。','Where the Reformation began.'],'Wittenberg','All Saints\' Church, Wittenberg',0]
];
// 路线：[id, 名称, 颜色, 说明, 点(经,纬)]
window.ROUTES = [
['abraham',['亚伯拉罕的行程','Abraham’s journey'],'#b45309',['吾珥→哈兰→示剑→埃及→希伯仑（依《创世记》）','Ur → Harran → Shechem → Egypt → Hebron (Genesis)'],[[46.1,30.96],[43.5,34.8],[39.03,36.86],[36.5,34.5],[35.28,32.21],[31.25,29.85],[35.11,31.52]]],
['exodus',['出埃及（传统路线）','The Exodus (traditional)'],'#1d4ed8',['埃及→西奈→摩押平原。路线在考古上未能确认。','Egypt → Sinai → plains of Moab; not confirmed by archaeology.'],[[31.8,30.6],[32.9,29.6],[33.97,28.54],[34.9,29.55],[35.75,31.0],[35.6,31.85]]],
['paul',['保罗的传道（简化）','Paul’s missions (simplified)'],'#7c3aed',['耶路撒冷→大马士革→安提阿→小亚细亚→希腊→罗马','Jerusalem → Damascus → Antioch → Asia Minor → Greece → Rome'],[[35.23,31.78],[36.29,33.51],[36.16,36.2],[32.5,37.9],[27.34,37.94],[22.94,40.64],[23.73,37.98],[24.8,35.2],[15.3,37.1],[12.45,41.9]]],
['hijra',['迁徙（希吉拉）','The Hijra'],'#15803d',['622年麦加→麦地那','Mecca → Medina, 622'],[[39.83,21.42],[39.1,22.7],[39.61,24.47]]],
['night',['夜行（信仰叙述）','Night Journey (faith account)'],'#be185d',['麦加→耶路撒冷','Mecca → Jerusalem'],[[39.83,21.42],[35.23,31.78]]]
];
// 复杂关系：历史上的相遇与冲突 [标题, 正文]
window.RELATIONS = [
{a:'jc',t:['犹太教与基督教：同根分枝','Judaism and Christianity: one root'],p:['基督教起于犹太教内部。长期的“取代论”认为教会取代以色列，并伴随反犹迫害；20世纪大屠杀之后，许多教会修正立场，承认神与犹太人的约并未废除。','Christianity began inside Judaism. For centuries “replacement” teaching held the church had superseded Israel, alongside persecution. After the Holocaust many churches revised this and affirm God’s covenant with the Jews stands.']},
{a:'ji',t:['犹太教与回教：近亲与纠葛','Judaism and Islam: close kin, tangled history'],p:['两者都是严格一神，律法与饮食相近。历史上犹太人在穆斯林治下多为受保护但地位较低的“顺民”（迪米），处境时好时坏，总体常优于中世纪欧洲。20世纪以来的巴勒斯坦—以色列冲突使关系急剧紧张；这场冲突主要关乎土地、民族与政治，也掺入宗教。','Both are strict monotheisms with similar law and food rules. Jews under Muslim rule were protected but second-class (dhimmi), better or worse by time and place, often faring better than in medieval Europe. The Israel–Palestine conflict since the 20th century has strained ties; it is mainly about land, nation and politics, with religion mixed in.']},
{a:'ci',t:['基督教与回教：对话与战争','Christianity and Islam: dialogue and war'],p:['回教敬耶稣与马利亚，却否认神子、三位一体与十字架之死。历史上有阿拉伯扩张、十字军、奥斯曼与欧洲战争、殖民时代；也有学术交流、长期共居与现代对话。','Islam honours Jesus and Mary but denies divine sonship, Trinity and crucifixion. History holds the Arab conquests, the Crusades, Ottoman–European wars and colonialism, but also shared scholarship, long coexistence and modern dialogue.']},
{a:'jci',t:['共享与争议的圣地','Shared and contested holy places'],p:['耶路撒冷圣殿山／尊贵禁地现由约旦宗教基金会管理清真寺院落，以色列掌控出入与治安，非穆斯林可访问但祈祷受限，是长期摩擦点。希伯仑的圣祖墓分区使用。','On the Temple Mount / Haram al-Sharif a Jordanian waqf runs the compound while Israel controls access and security; non-Muslims may visit with limits on prayer, a lasting flashpoint. The Hebron tomb is divided in use.']},
{a:'jci',t:['在马来西亚与东南亚','In Malaysia and Southeast Asia'],p:['马来西亚联邦宪法以伊斯兰教为联邦宗教，同时保障其他宗教和平信奉。基督徒主要在沙巴、砂拉越及各族群城市社区；本地犹太社群历史上很小（如槟城的旧犹太公墓）。','Malaysia’s constitution makes Islam the religion of the Federation while guaranteeing that other religions may be practised in peace. Christians are numerous in Sabah, Sarawak and city communities; the Jewish community was always tiny (the old Jewish cemetery in Penang survives).']}
];
// 人数（皮尤研究中心，2020年数字，2025年6月发布）
window.STATS = [['c',['基督教','Christians'],23,28.8],['i',['回教','Muslims'],20,25.6],['j',['犹太教（犹太人）','Jews'],0.148,0.2]];
// 视频：[归属, YouTube ID, 英文标题, 频道, 中文简介]
window.MEDIA = [
['j','g9b48p9NaYc','What Does it Mean to Be Jewish: Crash Course Religions #8','CrashCourse','做犹太人意味着什么'],
['c','y8xyZbbSWWg','Sacrifice, Redemption, and Miracles: The Story of Christianity: Crash Course Religions #9','CrashCourse','基督教的故事：牺牲、救赎与神迹'],
['c','TG55ErfdaeY','Christianity from Judaism to Constantine: Crash Course World History #11','CrashCourse','基督教如何从犹太教中兴起'],
['i','TpcbfxtdoI8','Islam, the Quran, and the Five Pillars: Crash Course World History #13','CrashCourse','回教、古兰经与五功'],
['i','vpQyrDs0Tmo','The History and Practice of Islam on Earth and Beyond: Crash Course Religions #10','CrashCourse','回教的历史与实践'],
['s','flmfrzshA9s','Death and Afterlife Across Religions: Crash Course Religions #17','CrashCourse','各宗教的死亡与来世观'],
['s','x0xJNs8EKcc','Visions of the End of the World: Crash Course Religions #22','CrashCourse','各宗教的末世图景']
];
