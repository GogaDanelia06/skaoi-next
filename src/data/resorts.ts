import type { Resort } from "./types";

export const resorts: Resort[] = [
  {
    slug: "gudauri",
    name: { en: "Gudauri", ka: "გუდაური" },
    region: { en: "Mtskheta-Mtianeti", ka: "მცხეთა-მთიანეთი" },
    tagline: {
      en: "Georgia's freeride capital",
      ka: "საქართველოს ფრირაიდის დედაქალაქი",
    },
    short: {
      en: "Wide-open bowls, endless powder and heli-skiing an hour from the clouds.",
      ka: "ღია ფერდობები, უსასრულო ფხვიერი თოვლი და ჰელისკი ღრუბლებთან ახლოს.",
    },
    guide: [
      {
        en: "Perched on the southern slopes of the Greater Caucasus at 2,200 metres, Gudauri is Georgia's most developed ski resort — and its freeride heart. Treeless, north-facing bowls hold light, dry snow for days after a storm, while a modern network of gondolas and chairlifts opens up over 2,000 metres of vertical.",
        ka: "დიდი კავკასიონის სამხრეთ კალთებზე, 2200 მეტრზე გაშენებული გუდაური საქართველოს ყველაზე განვითარებული სათხილამურო კურორტი და ფრირაიდის გულია. უტყეო, ჩრდილოეთისკენ მიმართული ფერდობები ქარბუქიდან დღეების შემდეგაც ინარჩუნებს მსუბუქ, მშრალ თოვლს, ხოლო საბაგიროების თანამედროვე ქსელი 2000 მეტრზე მეტ ვერტიკალს ხსნის.",
      },
      {
        en: "Beginners cruise the gentle lower slopes while experts push beyond the ropes into some of the most accessible backcountry in Europe. When the powder is deep, heli-skiing operators lift riders to untouched peaks along the northern frontier.",
        ka: "დამწყებები მშვიდად ეშვებიან ქვედა ფერდობებზე, გამოცდილები კი თოკებს იქით, ევროპის ერთ-ერთ ყველაზე ხელმისაწვდომ ბექქანთრიში გადიან. როცა თოვლი ღრმაა, ჰელისკის ოპერატორები მოთხილამურეებს ჩრდილოეთ საზღვართან ხელუხლებელ მწვერვალებამდე აჰყავთ.",
      },
    ],
    coords: { lat: 42.478, lon: 44.478 },
    base: 1996,
    summit: 3279,
    pisteKm: 70,
    difficultyMix: { green: 20, blue: 45, red: 25, black: 10 },
    season: {
      start: { en: "December", ka: "დეკემბერი" },
      end: { en: "April", ka: "აპრილი" },
    },
    passPrice: { adult: 70, child: 35 },
    distanceFromTbilisiKm: 120,
    bestFor: [
      { en: "Freeride", ka: "ფრირაიდი" },
      { en: "Intermediates", ka: "საშუალო დონე" },
      { en: "Heli-skiing", ka: "ჰელისკი" },
    ],
    heroImage: "/img/Gudauri/gud1.jpeg",
    cardImage: "/img/Gudauri/gud2.jpeg",
    gallery: [
      "/img/Gudauri/gud1.jpeg",
      "/img/Gudauri/gud2.jpeg",
      "/img/Gudauri/gud3.jpeg",
      "/img/gudhot.jpeg",
    ],
    accent: "#38bdf8",
    lifts: [
      { id: "gondola", name: { en: "Gudauri Gondola", ka: "გუდაურის გონდოლა" }, kind: "gondola", capacity: 2400, length: 2500 },
      { id: "kudebi", name: { en: "Kudebi Chair", ka: "კუდები" }, kind: "chairlift", capacity: 2200, length: 1800 },
      { id: "sadzele", name: { en: "Sadzele Chair", ka: "სადზელე" }, kind: "chairlift", capacity: 2000, length: 2100 },
      { id: "kobi", name: { en: "Kobi Gondola", ka: "კობის გონდოლა" }, kind: "gondola", capacity: 1800, length: 3300 },
      { id: "bidara", name: { en: "Bidara Chair", ka: "ბიდარა" }, kind: "chairlift", capacity: 1600, length: 1400 },
      { id: "beginner", name: { en: "Beginner Drag", ka: "დამწყებთა ბაგირი" }, kind: "drag", capacity: 900, length: 500 },
    ],
    trails: [
      { id: "village-green", name: { en: "Village Green", ka: "სოფლის მწვანე" }, difficulty: "green", length: 1200 },
      { id: "kobi-cruiser", name: { en: "Kobi Cruiser", ka: "კობის დაღმართი" }, difficulty: "blue", length: 3200 },
      { id: "sunny", name: { en: "Sunny Traverse", ka: "მზიანი ტრავერსი" }, difficulty: "blue", length: 2800 },
      { id: "kudebi-ridge", name: { en: "Kudebi Ridge", ka: "კუდების ქედი" }, difficulty: "red", length: 2400 },
      { id: "sadzele", name: { en: "Sadzele Face", ka: "სადზელეს ფერდი" }, difficulty: "red", length: 1900 },
      { id: "nurbi", name: { en: "Nurbi Meadows", ka: "ნურბის მდელოები" }, difficulty: "green", length: 1600 },
      { id: "shadow", name: { en: "Shadow Face", ka: "ჩრდილის კალთა" }, difficulty: "black", length: 1500 },
    ],
    highlights: [
      { title: { en: "2,000 m of vertical", ka: "2000 მ ვერტიკალი" }, text: { en: "One of the biggest lift-served verticals in the region.", ka: "რეგიონის ერთ-ერთი უდიდესი საბაგიროთი მოცული ვერტიკალი." } },
      { title: { en: "Legendary freeride", ka: "ლეგენდარული ფრირაიდი" }, text: { en: "Wide, safe off-piste right beside the lifts.", ka: "ფართო, უსაფრთხო ტრასისმიღმა ზონა საბაგიროებთან ახლოს." } },
      { title: { en: "Heli-skiing", ka: "ჰელისკი" }, text: { en: "Helicopter access to untouched Caucasus peaks.", ka: "ვერტმფრენით ხელმისაწვდომი ხელუხლებელი მწვერვალები." } },
    ],
  },
  {
    slug: "bakuriani",
    name: { en: "Bakuriani", ka: "ბაკურიანი" },
    region: { en: "Samtskhe-Javakheti", ka: "სამცხე-ჯავახეთი" },
    tagline: {
      en: "Where Georgia learns to ski",
      ka: "სადაც საქართველო თხილამურს სწავლობს",
    },
    short: {
      en: "Gentle tree-lined runs, a world-cup freestyle park and a century of ski history.",
      ka: "რბილი, ტყით შემოსილი ტრასები, მსოფლიო თასის ფრისტაილ-პარკი და საუკუნოვანი ისტორია.",
    },
    guide: [
      {
        en: "An hour of narrow-gauge railway above the spa town of Borjomi, Bakuriani sits in a forested volcanic caldera at 1,700 metres. Its sheltered, spruce-lined slopes and gentle gradients have made it Georgia's beginner and family capital for over a hundred years.",
        ka: "ბორჯომის ზემოთ, ვიწროლიანდაგიანი რკინიგზით ერთ საათში მისაღწევი ბაკურიანი 1700 მეტრზე, ტყიან ვულკანურ კალდერაში მდებარეობს. ნაძვნარით შემოსილი, დაცული და ფლატე ფერდობების წყალობით იგი უკვე საუკუნეზე მეტია საქართველოს დამწყებთა და ოჯახური დასვენების დედაქალაქია.",
      },
      {
        en: "Bakuriani stepped onto the world stage in 2023 as host of the FIS Snowboard, Freestyle & Freeski World Championships. The Didveli and Kokhta sectors now offer modern gondolas, a floodlit night-skiing piste and one of the region's best terrain parks.",
        ka: "ბაკურიანი მსოფლიო ასპარეზზე 2023 წელს გამოვიდა, როცა FIS-ის სნოუბორდის, ფრისტაილისა და ფრიესკის მსოფლიო ჩემპიონატს უმასპინძლა. დიდველისა და კოხტას სექტორები დღეს თანამედროვე გონდოლებს, განათებულ ღამის ტრასასა და რეგიონის ერთ-ერთ საუკეთესო ფრისტაილ-პარკს გვთავაზობს.",
      },
    ],
    coords: { lat: 41.749, lon: 43.533 },
    base: 1700,
    summit: 2702,
    pisteKm: 30,
    difficultyMix: { green: 40, blue: 35, red: 20, black: 5 },
    season: {
      start: { en: "December", ka: "დეკემბერი" },
      end: { en: "March", ka: "მარტი" },
    },
    passPrice: { adult: 55, child: 25 },
    distanceFromTbilisiKm: 180,
    bestFor: [
      { en: "Families", ka: "ოჯახები" },
      { en: "Beginners", ka: "დამწყებები" },
      { en: "Freestyle", ka: "ფრისტაილი" },
    ],
    heroImage: "/img/Bakuriani/bakuriani1.jpeg",
    cardImage: "/img/Bakuriani/bakuriani2.jpeg",
    gallery: [
      "/img/Bakuriani/bakuriani1.jpeg",
      "/img/Bakuriani/bakuriani2.jpeg",
      "/img/Bakuriani/bakuriani3.jpeg",
      "/img/Bakuriani/bakuriani4.jpeg",
    ],
    accent: "#a78bfa",
    lifts: [
      { id: "didveli", name: { en: "Didveli Gondola", ka: "დიდველის გონდოლა" }, kind: "gondola", capacity: 2400, length: 2700 },
      { id: "kokhta2", name: { en: "Kokhta-2 Gondola", ka: "კოხტა-2" }, kind: "gondola", capacity: 2000, length: 1900 },
      { id: "mitarbi", name: { en: "Mitarbi Chair", ka: "მიტარბი" }, kind: "chairlift", capacity: 1800, length: 1600 },
      { id: "tatra", name: { en: "Tatra Chair", ka: "ტატრა" }, kind: "chairlift", capacity: 1500, length: 1200 },
      { id: "plato", name: { en: "Plato Drag", ka: "პლატოს ბაგირი" }, kind: "drag", capacity: 800, length: 600 },
      { id: "carpet", name: { en: "Kids' Carpet", ka: "საბავშვო ტრანსპორტიორი" }, kind: "drag", capacity: 400, length: 150 },
    ],
    trails: [
      { id: "plato-green", name: { en: "Plato Green", ka: "პლატოს მწვანე" }, difficulty: "green", length: 900 },
      { id: "didveli-cruise", name: { en: "Didveli Cruise", ka: "დიდველის დაღმართი" }, difficulty: "blue", length: 2600 },
      { id: "kokhta-classic", name: { en: "Kokhta Classic", ka: "კოხტას კლასიკა" }, difficulty: "blue", length: 2100 },
      { id: "night-run", name: { en: "Night Run", ka: "ღამის ტრასა" }, difficulty: "blue", length: 1200 },
      { id: "worldcup", name: { en: "World Cup Piste", ka: "მსოფლიო თასის ტრასა" }, difficulty: "red", length: 1800 },
      { id: "mitarbi-steep", name: { en: "Mitarbi Steep", ka: "მიტარბის ციცაბო" }, difficulty: "red", length: 1400 },
      { id: "park-line", name: { en: "Park Line", ka: "პარკის ხაზი" }, difficulty: "black", length: 900 },
    ],
    highlights: [
      { title: { en: "World Championships 2023", ka: "მსოფლიო ჩემპიონატი 2023" }, text: { en: "Host of the FIS Freestyle, Freeski & Snowboard Worlds.", ka: "FIS-ის ფრისტაილის, ფრიესკისა და სნოუბორდის მსოფლიოს მასპინძელი." } },
      { title: { en: "Family-friendly", ka: "ოჯახისთვის იდეალური" }, text: { en: "Gentle slopes, ski schools and a dedicated kids' park.", ka: "რბილი ფერდობები, სათხილამურო სკოლები და საბავშვო პარკი." } },
      { title: { en: "Night skiing", ka: "ღამის სრიალი" }, text: { en: "A floodlit piste for evening laps.", ka: "განათებული ტრასა საღამოს სრიალისთვის." } },
    ],
  },
  {
    slug: "goderdzi",
    name: { en: "Goderdzi", ka: "გოდერძი" },
    region: { en: "Adjara", ka: "აჭარა" },
    tagline: {
      en: "Deep snow at the edge of the sea",
      ka: "ღრმა თოვლი ზღვის კიდეზე",
    },
    short: {
      en: "The Black Sea feeds Georgia's snowiest resort — untouched powder, few crowds.",
      ka: "შავი ზღვა კვებავს საქართველოს ყველაზე თოვლიან კურორტს — ხელუხლებელი თოვლი, ხალხმრავლობის გარეშე.",
    },
    guide: [
      {
        en: "High on the Goderdzi Pass in mountainous Adjara, this young resort catches moisture rolling off the nearby Black Sea — giving it the deepest, most frequent snowfall of any Georgian resort. Sitting above 2,000 metres, its open alpine slopes stay blanketed well into spring.",
        ka: "მაღალმთიან აჭარაში, გოდერძის უღელტეხილზე მდებარე ეს ახალგაზრდა კურორტი იჭერს ახლომდებარე შავი ზღვიდან მომავალ ტენს, რაც მას საქართველოს ყველაზე ღრმა და ხშირ თოვას ანიჭებს. 2000 მეტრზე ზემოთ განლაგებული მისი ღია ალპური ფერდობები გაზაფხულამდე თოვლითაა დაფარული.",
      },
      {
        en: "Goderdzi is still small and gloriously uncrowded, which makes it a freerider's secret. Off the marked runs, wide treeless faces and gentle gullies offer safe, playful powder days — and the drive up from Batumi trades palm trees for snowdrifts in under three hours.",
        ka: "გოდერძი ჯერ კიდევ პატარა და სასიამოვნოდ არახალხმრავალია, რაც მას ფრირაიდერების საიდუმლოდ აქცევს. მონიშნული ტრასების მიღმა, ფართო უტყეო კალთები და რბილი ხევები უსაფრთხო და მხიარულ თოვლიან დღეებს გვთავაზობს — ბათუმიდან აღმასვლა კი პალმებს სამ საათზე ნაკლებ დროში თოვლის ნამქერზე ცვლის.",
      },
    ],
    coords: { lat: 41.635, lon: 42.503 },
    base: 2025,
    summit: 2390,
    pisteKm: 15,
    difficultyMix: { green: 30, blue: 40, red: 25, black: 5 },
    season: {
      start: { en: "December", ka: "დეკემბერი" },
      end: { en: "April", ka: "აპრილი" },
    },
    passPrice: { adult: 40, child: 20 },
    distanceFromTbilisiKm: 252,
    bestFor: [
      { en: "Powder", ka: "ფხვიერი თოვლი" },
      { en: "Off-piste", ka: "ტრასის მიღმა" },
      { en: "Quiet", ka: "სიმშვიდე" },
    ],
    heroImage: "/img/Goderdzi/god1.jpeg",
    cardImage: "/img/Goderdzi/god2.jpeg",
    gallery: [
      "/img/Goderdzi/god1.jpeg",
      "/img/Goderdzi/god2.jpeg",
      "/img/Goderdzi/god3.jpeg",
    ],
    accent: "#34d399",
    lifts: [
      { id: "gondola", name: { en: "Goderdzi Gondola", ka: "გოდერძის გონდოლა" }, kind: "gondola", capacity: 1600, length: 1800 },
      { id: "sameba", name: { en: "Sameba Chair", ka: "სამების საბაგირო" }, kind: "chairlift", capacity: 1400, length: 1300 },
      { id: "plateau", name: { en: "Plateau Drag", ka: "პლატოს ბაგირი" }, kind: "drag", capacity: 900, length: 700 },
      { id: "beginner", name: { en: "Beginner Drag", ka: "დამწყებთა ბაგირი" }, kind: "drag", capacity: 700, length: 350 },
    ],
    trails: [
      { id: "meadow-green", name: { en: "Meadow Green", ka: "მდელოს მწვანე" }, difficulty: "green", length: 1100 },
      { id: "pass-cruiser", name: { en: "Pass Cruiser", ka: "უღელტეხილის დაღმართი" }, difficulty: "blue", length: 2200 },
      { id: "forest-gully", name: { en: "Forest Gully", ka: "ტყის ხევი" }, difficulty: "blue", length: 1500 },
      { id: "sameba-bowl", name: { en: "Sameba Face", ka: "სამების ფერდი" }, difficulty: "red", length: 1600 },
      { id: "powder-face", name: { en: "Powder Face", ka: "ფხვიერი კალთა" }, difficulty: "red", length: 1300 },
      { id: "north-chute", name: { en: "North Chute", ka: "ჩრდილოეთ კულუარი" }, difficulty: "black", length: 800 },
    ],
    highlights: [
      { title: { en: "Georgia's deepest snow", ka: "საქართველოს ყველაზე ღრმა თოვლი" }, text: { en: "Black Sea moisture means huge, frequent dumps.", ka: "შავი ზღვის ტენი ხშირ და უხვ თოვას ნიშნავს." } },
      { title: { en: "No crowds", ka: "ხალხმრავლობის გარეშე" }, text: { en: "Fresh tracks stay fresh for days.", ka: "ახალი კვალი დღეების განმავლობაში ახალი რჩება." } },
      { title: { en: "Freeride terrain", ka: "ფრირაიდის რელიეფი" }, text: { en: "Open, treeless faces made for powder.", ka: "ღია, უტყეო კალთები ფხვიერი თოვლისთვის." } },
    ],
  },
  {
    slug: "mestia",
    name: { en: "Mestia", ka: "მესტია" },
    region: { en: "Svaneti", ka: "სვანეთი" },
    tagline: {
      en: "Ski beneath medieval towers",
      ka: "ისრიალე შუა საუკუნეების კოშკების ქვეშ",
    },
    short: {
      en: "Tetnuldi and Hatsvali serve big alpine views over Svaneti's ancient towers.",
      ka: "თეთნულდი და ჰაცვალი სვანეთის უძველესი კოშკების თავზე გადაშლილ ალპურ ხედებს გთავაზობთ.",
    },
    guide: [
      {
        en: "Deep in Upper Svaneti, the highland town of Mestia is guarded by stone defensive towers a thousand years old — and framed by some of the highest peaks in the Caucasus. Two resorts serve it: forested little Hatsvali right above town, and the big, high, open slopes of Tetnuldi twenty minutes away.",
        ka: "ზემო სვანეთის სიღრმეში, მაღალმთიან მესტიას იცავს ათასწლოვანი ქვის თავდაცვითი კოშკები და გარშემორტყმულია კავკასიონის ერთ-ერთი უმაღლესი მწვერვალებით. მას ორი კურორტი ემსახურება: ქალაქის თავზე მდებარე პატარა, ტყიანი ჰაცვალი და ოცი წუთის სავალზე გადაშლილი თეთნულდის მაღალი, ღია ფერდობები.",
      },
      {
        en: "Tetnuldi climbs above 3,000 metres for long, scenic descents and serious off-piste beneath the glaciers of Mount Tetnuldi. It's a place to ski hard by day and sleep in a stone tower by night — the most spectacular, and remote, skiing in the country.",
        ka: "თეთნულდი 3000 მეტრზე ზემოთ ადის და გრძელ, ულამაზეს დაღმართებსა და თეთნულდის მყინვარების ქვეშ სერიოზულ ტრასისმიღმა სრიალს გთავაზობთ. აქ დღისით ინტენსიურად ისრიალებ, ღამით კი ქვის კოშკში გაათევ — ეს ქვეყნის ყველაზე შთამბეჭდავი და შორეული სამთო-სათხილამურო ადგილია.",
      },
    ],
    coords: { lat: 43.045, lon: 42.729 },
    base: 1600,
    summit: 3165,
    pisteKm: 25,
    difficultyMix: { green: 20, blue: 40, red: 30, black: 10 },
    season: {
      start: { en: "December", ka: "დეკემბერი" },
      end: { en: "April", ka: "აპრილი" },
    },
    passPrice: { adult: 45, child: 22 },
    distanceFromTbilisiKm: 456,
    bestFor: [
      { en: "Scenery", ka: "ხედები" },
      { en: "Ski touring", ka: "სკიტური" },
      { en: "Advanced", ka: "გამოცდილები" },
    ],
    heroImage: "/img/Mestia/mest1.jpeg",
    cardImage: "/img/Mestia/mest2.jpeg",
    gallery: [
      "/img/Mestia/mest1.jpeg",
      "/img/Mestia/mest2.jpeg",
      "/img/Mestia/mest3.jpeg",
      "/img/svaneti.jpeg",
    ],
    accent: "#818cf8",
    lifts: [
      { id: "tetnuldi1", name: { en: "Tetnuldi Chair 1", ka: "თეთნულდი 1" }, kind: "chairlift", capacity: 1800, length: 1700 },
      { id: "tetnuldi2", name: { en: "Tetnuldi Chair 2", ka: "თეთნულდი 2" }, kind: "chairlift", capacity: 1600, length: 1500 },
      { id: "tetnuldi3", name: { en: "Tetnuldi Chair 3", ka: "თეთნულდი 3" }, kind: "chairlift", capacity: 1500, length: 1400 },
      { id: "hatsvali", name: { en: "Hatsvali Gondola", ka: "ჰაცვალის გონდოლა" }, kind: "gondola", capacity: 1400, length: 1600 },
      { id: "zuruldi", name: { en: "Zuruldi Chair", ka: "ზურულდი" }, kind: "chairlift", capacity: 1200, length: 1100 },
      { id: "base", name: { en: "Base Drag", ka: "ქვედა ბაგირი" }, kind: "drag", capacity: 700, length: 400 },
    ],
    trails: [
      { id: "zuruldi-green", name: { en: "Zuruldi Green", ka: "ზურულდის მწვანე" }, difficulty: "green", length: 1300 },
      { id: "village-return", name: { en: "Village Return", ka: "სოფლისკენ დაბრუნება" }, difficulty: "green", length: 1500 },
      { id: "hatsvali-forest", name: { en: "Hatsvali Forest", ka: "ჰაცვალის ტყე" }, difficulty: "blue", length: 2000 },
      { id: "tetnuldi-panorama", name: { en: "Tetnuldi Panorama", ka: "თეთნულდის პანორამა" }, difficulty: "blue", length: 3000 },
      { id: "glacier-view", name: { en: "Glacier View", ka: "მყინვარის ხედი" }, difficulty: "red", length: 2400 },
      { id: "tower-traverse", name: { en: "Tower Traverse", ka: "კოშკების ტრავერსი" }, difficulty: "red", length: 1800 },
      { id: "ushba-face", name: { en: "Ushba Face", ka: "უშბას კალთა" }, difficulty: "black", length: 1600 },
    ],
    highlights: [
      { title: { en: "UNESCO Svaneti", ka: "იუნესკოს სვანეთი" }, text: { en: "Ski above thousand-year-old tower houses.", ka: "ისრიალე ათასწლოვანი კოშკების თავზე." } },
      { title: { en: "3,000 m+ terrain", ka: "3000 მ+ რელიეფი" }, text: { en: "Tetnuldi's high, long and scenic descents.", ka: "თეთნულდის მაღალი, გრძელი და ულამაზესი დაღმართები." } },
      { title: { en: "Ski touring", ka: "სკიტური" }, text: { en: "Endless backcountry beneath the glaciers.", ka: "უსასრულო ბექქანთრი მყინვარების ქვეშ." } },
    ],
  },
];

export const resortSlugs = resorts.map((r) => r.slug);

export function getResort(slug: string): Resort | undefined {
  return resorts.find((r) => r.slug === slug);
}
