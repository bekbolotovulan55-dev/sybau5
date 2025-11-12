const shows = [
  {
    title: "Breaking Bad",
    year: 2008,
    genre: "Crime",
    rating: 9.5,
    seasons: 5,
    duration: 47,
    finished: true,
    actors: ["Bryan Cranston", "Aaron Paul"],
    country: "USA"
  },
  {
    title: "Stranger Things",
    year: 2016,
    genre: "Sci-Fi",
    rating: 8.7,
    seasons: 5,
    duration: 50,
    finished: false,
    actors: ["Millie Bobby Brown", "Finn Wolfhard"],
    country: "USA"
  },
  {
    title: "Game of Thrones",
    year: 2011,
    genre: "Fantasy",
    rating: 9.3,
    seasons: 8,
    duration: 55,
    finished: true,
    actors: ["Emilia Clarke", "Kit Harington"],
    country: "USA"
  },
  {
    title: "The Witcher",
    year: 2019,
    genre: "Fantasy",
    rating: 8.1,
    seasons: 3,
    duration: 60,
    finished: false,
    actors: ["Henry Cavill", "Anya Chalotra"],
    country: "Poland/USA"
  },
  {
    title: "The Boys",
    year: 2019,
    genre: "Action",
    rating: 8.9,
    seasons: 4,
    duration: 55,
    finished: false,
    actors: ["Karl Urban", "Antony Starr"],
    country: "USA"
  },
  {
    title: "Peaky Blinders",
    year: 2013,
    genre: "Crime",
    rating: 8.8,
    seasons: 6,
    duration: 58,
    finished: true,
    actors: ["Cillian Murphy", "Paul Anderson"],
    country: "UK"
  },
  {
    title: "Sherlock",
    year: 2010,
    genre: "Mystery",
    rating: 9.1,
    seasons: 4,
    duration: 90,
    finished: true,
    actors: ["Benedict Cumberbatch", "Martin Freeman"],
    country: "UK"
  },
  {
    title: "The Office",
    year: 2005,
    genre: "Comedy",
    rating: 9.0,
    seasons: 9,
    duration: 22,
    finished: true,
    actors: ["Steve Carell", "John Krasinski"],
    country: "USA"
  },
  {
    title: "Friends",
    year: 1994,
    genre: "Comedy",
    rating: 8.9,
    seasons: 10,
    duration: 22,
    finished: true,
    actors: ["Jennifer Aniston", "Courteney Cox"],
    country: "USA"
  },
  {
    title: "The Mandalorian",
    year: 2019,
    genre: "Sci-Fi",
    rating: 8.8,
    seasons: 3,
    duration: 45,
    finished: false,
    actors: ["Pedro Pascal", "Gina Carano"],
    country: "USA"
  }
];

shows.forEach(show => {
  console.log(`${show.title} — рейтинг: ${show.rating}`);
});

const formattedShows = shows.map(show =>` ${show.title} (${show.year}) — ${show.seasons} сезонов`);
console.log(formattedShows);

const unfinishedShows = shows.filter(show => !show.finished);
console.log(unfinishedShows);

const moreThanFiveSeasons = shows.find(show => show.seasons > 5);
console.log(moreThanFiveSeasons);

console.log("рейтингвыше 9:");
shows.forEach(show => {
    console.log(`${show.title}: ${show.rating >9}`);
});

console.log("вышел после 2000 года:");
shows.forEach(show => {
    console.log(` ${show.title}: ${show.year > 2000}`);
});

const avgRating = shows.reduce((sum, show) => sum + show.rating, 0) / shows.length;
console.log(avgRating.toFixed(2));

const sortedByRating = [...shows].sort((a, b) => b.rating - a.rating);
console.log(sortedByRating);

