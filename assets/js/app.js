const cl = console.log;

const anime = [
  {
    id: 1,
    title: "Demon Slayer: Kimetsu no Yaiba",
    year: 2019,
    rating: 8.8,
    image: "https://www.themoviedb.org/t/p/w1280/aFRDH3P7TX61FVGpaLhKr6QiOC1.jpg",
    overview:
      "Tanjiro Kamado joins the Demon Slayer Corps after demons slaughter his family and curse his sister.",
  },
  {
    id: 2,
    title: "Death Note",
    year: 2006,
    rating: 8.9,
    image:
      "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/qDhbGqjZ7yFwa7FMIzuiQTQMfEQ.jpg",
    overview:
      "A high school student discovers a notebook with deadly powers and sets out to rid the world of criminals.",
  },
  {
    id: 3,
    title: "Naruto: Shippuden",
    year: 2007,
    rating: 8.7,
    image:
      "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/bBqEiQbbfyt4MWR3NhDZMbS4Wp8.jpg",
    overview:
      "Naruto Uzumaki continues his journey to become Hokage, facing powerful enemies and protecting his friends.",
  },
  {
    id: 4,
    title: "Jujutsu Kaisen",
    year: 2020,
    rating: 8.6,
    image:
      "https://wallpapercave.com/wp/wp8936520.jpg",
    overview:
      "A boy swallows a cursed object and joins a school of sorcerers to fight deadly curses.",
  },
  {
    id: 5,
    title: "One Punch Man",
    year: 2015,
    rating: 8.5,
    image:
      "https://image.tmdb.org/t/p/w440_and_h660_face/iE3s0lG5QVdEHOEZnoAxjmMtvne.jpg",
    overview:
      "Saitama is a superhero who can defeat any opponent with a single punch but struggles with boredom and purpose.",
  },
  {
    id: 6,
    title: "My Hero Academia",
    year: 2016,
    rating: 8.4,
    image:
      "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/tTrI6PwqzxkgO3dvQ7BEKXM7SYR.jpg",
    overview:
      "In a world where most people have superpowers, a powerless boy dreams of becoming the greatest hero.",
  },
  {
    id: 7,
    title: "Dragon Ball Z",
    year: 1989,
    rating: 8.5,
    image:
      "https://image.tmdb.org/t/p/w440_and_h660_face/6VKOfL6ihwTiB5Vibq6QTfzhxA6.jpg",
    overview:
      "Goku and his friends defend Earth from powerful foes in epic battles spanning the universe.",
  },
  {
    id: 8,
    title: "Hunter x Hunter",
    year: 2011,
    rating: 9.0,
    image:
      "https://image.tmdb.org/t/p/w440_and_h660_face/ucpgmUR1h5Te1BYegKItoPjOeF7.jpg",
    overview:
      "Gon Freecss becomes a Hunter to find his missing father while facing dangerous adventures and enemies.",
  },
  {
    id: 9,
    title: "Tokyo Ghoul",
    year: 2014,
    rating: 7.8,
    image:
      "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/1m4RlC9BTCbyY549TOdVQ5NRPcR.jpg",
    overview:
      "A college student is transformed into a half-ghoul after a deadly encounter and struggles to live between two worlds.",
  },
  {
    id: 10,
    title: "Bleach: Thousand-Year Blood War",
    year: 2022,
    rating: 8.9,
    image:
      "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/2EewmxXe72ogD0EaWM8gqa0ccIw.jpg",
    overview:
      "Ichigo Kurosaki returns to face the Quincy army in a war that will shake the Soul Society.",
  },
  {
    id: 11,
    title: "Attack on Titan",
    year: 2013,
    rating: 9.0,
    image:
      "https://image.tmdb.org/t/p/w440_and_h660_face/hTP1DtLGFamjfu8WqjnuQdP1n4i.jpg",
    overview:
      "After humanity is nearly exterminated by giant creatures, survivors fight back against the terrifying Titans.",
  },
  {
    id: 12,
    title: "Fullmetal Alchemist: Brotherhood",
    year: 2009,
    rating: 9.1,
    image:
      "https://media.themoviedb.org/t/p/w600_and_h900_bestv2/5ZFUEOULaVml7pQuXxhpR2SmVUw.jpg",
    overview:
      "Two brothers use alchemy to restore their bodies after a failed ritual, uncovering deep government secrets.",
  },
  
  {
  id: 13,
  title: "Black Clover",
  year: 2017,
  rating: 8.2,
  image: "https://pbs.twimg.com/media/FpKGaWaaQAQpn_M?format=jpg&name=4096x4096",
  overview: "Asta, a boy born without magic, aims to become the Wizard King in a world where magic is everything."
},

{
  id: 14,
  title: "Steins;Gate",
  year: 2011,
  rating: 9.0,
  image: "https://static1.cbrimages.com/wordpress/wp-content/uploads/sharedimages/2024/04/steins-gate-2011.jpg",
  overview: "A self-proclaimed mad scientist discovers a way to send messages into the past, altering the present in unpredictable ways."
},
{
  id: 15,
  title: "Code Geass: Lelouch of the Rebellion",
  year: 2006,
  rating: 8.8,
  image: "https://image.tmdb.org/t/p/original/91HOF3xiKsVr4t7knMs55FO0tER.jpg",
  overview: "Lelouch, a prince in exile, gains a mysterious power called Geass and sets out to overthrow an empire while hiding his true identity."
},
{
  id: 16,
  title: "Neon Genesis Evangelion",
  year: 1995,
  rating: 8.7,
  image: "https://images.fineartamerica.com/images/artworkimages/mediumlarge/3/neon-genesis-evangelion-mary-woods.jpg",
  overview: "Teenagers pilot giant mechs called Evangelions to protect humanity from monstrous beings known as Angels, while exploring deep psychological themes."
}


];

let result = "";

anime.forEach((movie) => {
  result += `
      <div class="col-6 col-md-3 mb-4">
        <div class="card">
          <figure class="movieCard">
            <img src="${movie.image}" title="${movie.title}" alt="${movie.title}">
            <figcaption>
              <div class="titleInfo d-flex justify-content-between align-items-center">
                <h2>${movie.title}</h2>
                <h3><span class="badge badge-success">${movie.rating}</span></h3>
              </div>
              <div class="overview">
                <h5>${movie.title}</h5>
                <p>${movie.overview}</p>
              </div>
            </figcaption>
          </figure>
        </div>
      </div>`;
});





movieContainer.innerHTML = result;
