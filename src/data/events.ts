import type { Localized } from "./types";

export interface SkiEvent {
  id: string;
  title: Localized;
  discipline: Localized;
  date: Localized;
  image: string;
  description: Localized;
}

export const championship = {
  title: {
    en: "FIS World Championships 2023",
    ka: "FIS-ის მსოფლიო ჩემპიონატი 2023",
  },
  location: { en: "Bakuriani, Georgia", ka: "ბაკურიანი, საქართველო" },
  blurb: {
    en: "In 2023 Bakuriani became the first Georgian resort ever to host a FIS World Championships, welcoming up to 200 athletes from 40 countries across snowboard, freestyle and freeski.",
    ka: "2023 წელს ბაკურიანი გახდა პირველი ქართული კურორტი, რომელმაც FIS-ის მსოფლიო ჩემპიონატს უმასპინძლა — 40 ქვეყნიდან 200-მდე სპორტსმენი სნოუბორდში, ფრისტაილსა და ფრიესკიში.",
  },
  image: "/img/crowd.webp",
  stats: [
    { value: "40", label: { en: "Countries", ka: "ქვეყანა" } },
    { value: "200", label: { en: "Athletes", ka: "სპორტსმენი" } },
    { value: "11", label: { en: "Disciplines", ka: "დისციპლინა" } },
  ],
};

export const events: SkiEvent[] = [
  {
    id: "parallel-slalom",
    title: { en: "Parallel Giant Slalom", ka: "პარალელური გიგანტური სლალომი" },
    discipline: { en: "Snowboard", ka: "სნოუბორდი" },
    date: { en: "19 February 2022", ka: "19 თებერვალი, 2022" },
    image: "/img/slalom1.jpeg",
    description: {
      en: "The men's parallel giant slalom in snowboarding was won by Benjamin Karl of Austria, the 2010 silver and 2014 bronze medalist, with Tim Mastnak of Slovenia taking silver — his first Olympic medal.",
      ka: "მამაკაცთა პარალელური გიგანტური სლალომი სნოუბორდში მოიგო 2010 წლის ვერცხლისა და 2014 წლის ბრინჯაოს მედალოსანმა ავსტრიელმა ბენჯამინ კარლმა. სლოვენიელმა ტიმ მასტნაკმა ვერცხლი მოიპოვა — მისი პირველი ოლიმპიური მედალი.",
    },
  },
  {
    id: "giant-slalom",
    title: { en: "Giant Slalom", ka: "გიგანტური სლალომი" },
    discipline: { en: "Snowboard", ka: "სნოუბორდი" },
    date: { en: "20 February 2022", ka: "20 თებერვალი, 2022" },
    image: "/img/slalom2.jpeg",
    description: {
      en: "Giant slalom is an alpine discipline in which riders carve between gates spaced further apart than in slalom but closer than in Super-G — a test of pure edge control.",
      ka: "გიგანტური სლალომი ალპური დისციპლინაა, სადაც სპორტსმენები სრიალებენ კარიბჭეებს შორის, რომლებიც სლალომზე მეტ, მაგრამ Super-G-ზე ნაკლებ მანძილზეა განლაგებული — ეს კიდეების კონტროლის ნამდვილი გამოცდაა.",
    },
  },
  {
    id: "freeski-2022",
    title: { en: "Freeski", ka: "ფრიესკი" },
    discipline: { en: "Ski", ka: "თხილამური" },
    date: { en: "21 February 2022", ka: "21 თებერვალი, 2022" },
    image: "/img/slalom3.jpeg",
    description: {
      en: "Freeskiing, or new-school skiing, blends tricks, jumps and terrain-park features. It grew out of snowboarding's rise combined with the progression of freestyle skiing.",
      ka: "ფრიესკი, ანუ ახალი სკოლის თხილამური, აერთიანებს ილეთებს, ხტომებსა და პარკის ელემენტებს. იგი წარმოიშვა სნოუბორდის აღმავლობისა და ფრისტაილის განვითარების შერწყმით.",
    },
  },
  {
    id: "slalom-2023",
    title: { en: "Slalom", ka: "სლალომი" },
    discipline: { en: "Ski", ka: "თხილამური" },
    date: { en: "5 February 2023", ka: "5 თებერვალი, 2023" },
    image: "/img/march1.jpeg",
    description: {
      en: "Slalom involves skiing between poles set closer together than any other alpine discipline, demanding quick, short turns and split-second reactions.",
      ka: "სლალომი გულისხმობს სრიალს ბოძებს შორის, რომლებიც ნებისმიერ სხვა ალპურ დისციპლინაზე უფრო ახლოსაა განლაგებული — საჭიროა სწრაფი, მოკლე მოხვევები და წამიერი რეაქცია.",
    },
  },
  {
    id: "worldcup-test",
    title: { en: "World Cup Test Event", ka: "მსოფლიო თასის სატესტო ეტაპი" },
    discipline: { en: "Snowboard", ka: "სნოუბორდი" },
    date: { en: "6 February 2023", ka: "6 თებერვალი, 2023" },
    image: "/img/march2.jpeg",
    description: {
      en: "Bakuriani's World Cup stages served as test events for the 2023 World Championships, with athletes from dozens of countries proving the resort ready for the world stage.",
      ka: "ბაკურიანის მსოფლიო თასის ეტაპები 2023 წლის მსოფლიო ჩემპიონატის სატესტო ღონისძიებებად იქცა — ათეულობით ქვეყნის სპორტსმენმა დაადასტურა, რომ კურორტი მსოფლიო ასპარეზისთვის მზად იყო.",
    },
  },
  {
    id: "freestyle-2023",
    title: { en: "Freestyle", ka: "ფრისტაილი" },
    discipline: { en: "Ski", ka: "თხილამური" },
    date: { en: "5 March 2023", ka: "5 მარტი, 2023" },
    image: "/img/freestyle1.jpeg",
    description: {
      en: "Freestyle skiing spans aerials, moguls, cross, half-pipe, slopestyle and big air — athletes launch flips and spins and slide rails as part of the Winter Olympic programme.",
      ka: "ფრისტაილი მოიცავს აერიალს, მოგულს, კროსს, ჰაფფაიფს, სლოუპსტაილსა და ბიგ-ეარს — სპორტსმენები ასრულებენ ჰაერში გადატრიალებებსა და ტრიალებს ზამთრის ოლიმპიური პროგრამის ფარგლებში.",
    },
  },
];
