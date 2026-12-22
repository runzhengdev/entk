const QUESTION_BANK = (() => {
  const reading = [], matching = [], phoenix = [];
  const addReading = (unit, rows) => rows.forEach(([prompt, choices, answer], index) => reading.push({ id: `reading-${unit}-${index + 1}`, section: 'reading', unit, prompt, choices, answer }));
  const addMatching = (unit, rows, supplemental = false) => rows.forEach(([prompt, translation], index) => matching.push({ id: `matching-${unit}-${index + 1}`, section: 'matching', unit, prompt, translation, supplemental }));
  const addPhoenix = (unit, rows) => rows.forEach(([prompt, answer, originalWrong, extra1, extra2], index) => phoenix.push({ id: `phoenix-${unit}-${index + 1}`, section: 'phoenix', unit, prompt, choices: [answer, originalWrong, extra1, extra2], answer: 0 }));
  addReading('U1', [
    ['China has been described as an “________” economic powerhouse.', ['emerged', 'emerging', 'emergence', 'emergency'], 1],
    ['These art works bear ________ to the creativeness of the Chinese people.', ['witness', 'host', 'scale', 'exhibitor'], 0],
    ['The air pollution ________ most acceptable levels by 10 times or more.', ['excess', 'exceeding', 'exceeds', 'excessive'], 2],
    ['Modernization of the system and capacity for primary-level governance was ________ at the meeting.', ['exhibited', 'highlighted', 'attracted', 'hit'], 1],
    ['Only by ________ and using your mistakes in this way can you make significant advances in your business and your career.', ['signing', 'emerging', 'vitalizing', 'embracing'], 3],
    ['________ the underprivileged lies in assuring them that education holds the real source of power.', ['Empowering', 'Enforcing', 'Driving', 'Leading'], 0],
    ['Multiples can be ________ in combination for more complex missions than could be achieved by one CubeSat alone.', ['built', 'designed', 'deployed', 'provided'], 2],
    ['Society is now much more ________ than ever before.', ['different', 'intensive', 'extensive', 'diverse'], 3],
    ['Our goods compete ________ product quality, reliability and above all variety.', ['given', 'in terms of', 'leading to', 'focusing on'], 1],
    ['Chinese architecture is an independent art ________ wooden structures.', ['featuring', 'intended', 'joined', 'manufacturing'], 0]
  ]);
  addReading('U2', [
    ['________ feelings affect generation after generation of teachers and students.', ['Patriotism', 'Patriotic', 'Patriot', 'Patriotically'], 1],
    ['The news media, as a social instrument, ________ many social responsibility.', ['presumed', 'consumed', 'assumed', 'summed'], 2],
    ['In this case, there is an urgent need for people in developing countries to ________ clean water to improve their health.', ['block', 'strive for', 'force into', 'have access to'], 3],
    ['Professional fashion models are particularly ________ to eating disorders resulting from occupational demands to maintain extreme thinness.', ['vulnerable', 'responsible', 'reduced', 'impoverished'], 0],
    ['Many of the changes observed in the climate are ________ in thousands, if not hundreds of thousands of years, and some changes already set in motion are irreversible over hundreds to thousands of years.', ['precedent', 'unprecedented', 'proceeded', 'proceeding'], 1],
    ['Many species are in peril of ________ because of our destruction of their natural habitat.', ['extinction', 'extinct', 'experiment', 'experience'], 0],
    ['Building a home ________ can be both exciting and challenging.', ['from scratch', 'consistently', 'due to', 'critically'], 0],
    ['________ any barriers, any show of kindness portrays an act of love.', ['Respective of', 'In addition', 'Irrespective of', 'Pass on'], 2],
    ['These reforms will not only benefit both our countries, but contribute to global economic balance and broader ________.', ['transmission', 'sovereignty', 'inauguration', 'prosperity'], 3],
    ['I was ________ by the sheer quantity of information available.', ['dedicated', 'undertaken', 'reminded', 'overwhelmed'], 3]
  ]);
  addReading('U3', [
    ['From data collected, it seems the things that cause us to lose the most sleep, ________, are sporting events, time changes, and holidays.', ['in average', 'on average', 'by average', 'of average'], 1],
    ['Their ability to ________ themselves has been an important source of relative stability both within the countries and on world food markets.', ['feed', 'breed', 'cultivate', 'develop'], 0],
    ['I disagree with the premise that economic development has ________ over the environment.', ['security', 'poverty', 'failure', 'priority'], 3],
    ['Most poultry farmers have to ________ commercially manufactured feeds.', ['live on', 'rely on', 'insist on', 'feed on'], 1],
    ['Interior designers spend their working lives keeping up ________ with the latest trends.', ['to date', 'on date', 'till date', 'in date'], 0],
    ['Make full use of every second, because this attitude would ________ you and make your life efficient.', ['benefit from', 'be benefited', 'benefit', 'be benefited from'], 2],
    ['Gray wolves once were seen here and there in the Yellowstone area and much of the continental United States, but they were gradually ________ by human development.', ['replaced', 'placed', 'displaced', 'displayed'], 2],
    ['The new law does not ________ land used for farming.', ['apply for', 'contribute to', 'succeed in', 'refer to'], 3],
    ['Asian economies have introduced new measures to promote the digital economy, advancing digital infrastructure construction and international digital cooperation, ________ initiatives.', ['among', 'among other', 'other than', 'between other'], 1],
    ['Every year a national plan outlines and ________ special problems for research.', ['assigns', 'conducts', 'spreads', 'provides'], 0]
  ]);
  addMatching('U1', [
    ['express concerns about the possibility of infringement', '对侵权的可能性表示担忧'],
    ['infringe upon legitimate rights', '侵犯合法权利'],
    ['specialize in handling intellectual property cases', '专门处理知识产权案件'],
    ['use AI to simulate sb’s voice without permission', '未经许可使用人工智能模拟某人的声音'],
    ['meet the definition of infringement', '符合侵权的定义'],
    ['featuring AI-generated voices', '以人工智能生成的声音为特色的'],
    ['solicit public opinions on sth', '征求公众对于某事的意见'],
    ['a draft measure addressing emerging AI services', '一项针对新兴人工智能服务的措施草案'],
    ['regulate the application of the new technology', '规范新技术的应用'],
    ['promote sth’s healthy development', '促进某事物的健康发展']
  ]);
  addMatching('U2', [
    ['build bridges of communication', '搭建沟通桥梁'],
    ['a vital force for the Belt and Road cooperation', '“一带一路”合作的重要力量'],
    ['promote the building of a community with a shared future for mankind', '推动构建人类命运共同体'],
    ['be welcomed by the international community', '受到国际社会的欢迎'],
    ['give full play to the exemplary role', '充分发挥示范作用'],
    ['with rich experience in cross-cultural communication', '凭借丰富的跨文化交流经验'],
    ['promote Chinese culture to the world', '向世界推广中国文化'],
    ['storytelling from the first-person point of view', '用第一人称的视角讲故事'],
    ['share common aspirations and commitments', '有着共同的愿望和责任'],
    ['contribute to the progress and development of mankind', '为人类的进步和发展做出贡献']
  ]);
  addMatching('U3', [
    ['major in spacecraft design and engineering', '主修航天器设计与工程'],
    ['the live broadcast of our nation’s first spacewalk', '我国首次太空行走的现场直播'],
    ['integrated directional and orbital control technology for sophisticated spacecraft', '复杂航天器的综合定向和轨道控制技术'],
    ['guidance, navigation and control technology for aerospace systems', '航空航天系统的制导、导航和控制技术'],
    ['relax sb’s attention and instruction on his/her students', '某人放松对学生的关注和指导'],
    ['pose a huge challenge to sb', '对某人构成巨大的挑战'],
    ['conduct initial analysis of data', '进行初步数据分析'],
    ['meet the expectations of the Party and the people', '满足党和人民的期望'],
    ['with the mission commander’s guidance', '在总指挥的指导下'],
    ['with the crew members’ close cooperation', '在全体人员的密切配合下']
  ]);
  addPhoenix('U1', [
    ['Computer games may have bad effects ______ kids.', 'on', 'in', 'at', 'under'],
    ['There has been a huge increase ______ cheating in school.', 'in', 'at', 'on', 'with'],
    ['Some sites offer to do homework for students ______ a price.', 'at', 'on', 'in', 'by'],
    ['Students are now working ______ a project.', 'on', 'to', 'under', 'across'],
    ['Their homework is uploaded ______ a website.', 'onto', 'from', 'against', 'under']
  ]);
  addPhoenix('U2', [
    ['There is an argument ______ the father and the son.', 'between', 'among', 'under', 'across'],
    ['He was dissatisfied ______ the cheese he bought yesterday.', 'with', 'to', 'at', 'into'],
    ['We should fight ______ pollution.', 'against', 'for', 'under', 'across'],
    ['There are many differences ______ the two dishes.', 'between', 'in', 'for', 'against'],
    ["Food and water play an important role ______ people's lives.", 'in', 'for', 'at', 'under']
  ]);
  addPhoenix('U3', [
    ['He often suffers ______ headaches.', 'from', 'for', 'at', 'into'],
    ['The students are busy preparing ______ the final exam.', 'for', 'with', 'under', 'across'],
    ['You should learn from those who are ______ a higher level than you.', 'at', 'on', 'for', 'into'],
    ['He just hangs around ______ the street after work.', 'on', 'at', 'with', 'into'],
    ['They came to help us just ______ pity and kindness.', 'out of', 'instead of', 'apart from', 'in place of']
  ]);
  return [...reading, ...matching, ...phoenix];
})();
