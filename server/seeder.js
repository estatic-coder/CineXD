const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Movie = require('./models/Movie');
const User = require('./models/User');
const connectDB = require('./config/db');

dotenv.config();
connectDB();

const sampleMovies = [
  {
    title: 'The Godfather',
    description: 'The aging patriarch of an organized crime dynasty transfers control of his clandestine empire to his reluctant son.',
    genre: ['Crime', 'Drama'],
    releaseYear: 1972,
    director: 'Francis Ford Coppola',
    cast: ['Marlon Brando', 'Al Pacino', 'James Caan'],
    poster: 'https://upload.wikimedia.org/wikipedia/en/1/1c/Godfather_ver1.jpg',
    averageRating: 0,
    totalReviews: 0,
  },
  {
    title: 'Fight Club',
    description: 'An insomniac office worker and a devil-may-care soapmaker form an underground fight club that evolves into something much, much more.',
    genre: ['Drama'],
    releaseYear: 1999,
    director: 'David Fincher',
    cast: ['Brad Pitt', 'Edward Norton', 'Meat Loaf'],
    poster: 'https://upload.wikimedia.org/wikipedia/en/f/fc/Fight_Club_poster.jpg',
    averageRating: 0,
    totalReviews: 0,
  },
  {
    title: 'Forrest Gump',
    description: 'The presidencies of Kennedy and Johnson, the events of Vietnam, Watergate and other historical events unfold through the perspective of an Alabama man with an IQ of 75, whose only desire is to be reunited with his childhood sweetheart.',
    genre: ['Drama', 'Romance'],
    releaseYear: 1994,
    director: 'Robert Zemeckis',
    cast: ['Tom Hanks', 'Robin Wright', 'Gary Sinise'],
    poster: 'https://upload.wikimedia.org/wikipedia/en/6/67/Forrest_Gump_poster.jpg',
    averageRating: 0,
    totalReviews: 0,
  },
  {
    title: 'Inception',
    description: 'A thief who steals corporate secrets through the use of dream-sharing technology is given the inverse task of planting an idea into the mind of a C.E.O.',
    genre: ['Action', 'Sci-Fi', 'Thriller'],
    releaseYear: 2010,
    director: 'Christopher Nolan',
    cast: ['Leonardo DiCaprio', 'Joseph Gordon-Levitt', 'Elliot Page'],
    poster: 'https://upload.wikimedia.org/wikipedia/en/2/2e/Inception_%282010%29_theatrical_poster.jpg',
    averageRating: 0,
    totalReviews: 0,
  },
  {
    title: 'The Avengers',
    description: 'Earth\'s mightiest heroes must come together and learn to fight as a team if they are going to stop the mischievous Loki and his alien army from enslaving humanity.',
    genre: ['Action', 'Adventure', 'Sci-Fi'],
    releaseYear: 2012,
    director: 'Joss Whedon',
    cast: ['Robert Downey Jr.', 'Chris Evans', 'Scarlett Johansson'],
    poster: 'https://upload.wikimedia.org/wikipedia/en/8/8a/The_Avengers_%282012_film%29_poster.jpg',
    averageRating: 0,
    totalReviews: 0,
  },
  {
    title: 'Jurassic Park',
    description: 'A pragmatic paleontologist visiting an almost complete theme park is tasked with protecting a couple of kids after a power failure causes the park\'s cloned dinosaurs to run loose.',
    genre: ['Adventure', 'Sci-Fi'],
    releaseYear: 1993,
    director: 'Steven Spielberg',
    cast: ['Sam Neill', 'Laura Dern', 'Jeff Goldblum'],
    poster: 'https://upload.wikimedia.org/wikipedia/en/e/e7/Jurassic_Park_poster.jpg',
    averageRating: 0,
    totalReviews: 0,
  },
  {
    title: 'The Lion King',
    description: 'Lion prince Simba and his father are targeted by his bitter uncle, who wants to ascend the throne himself.',
    genre: ['Animation', 'Adventure', 'Drama'],
    releaseYear: 1994,
    director: 'Roger Allers',
    cast: ['Matthew Broderick', 'Jeremy Irons', 'James Earl Jones'],
    poster: 'https://upload.wikimedia.org/wikipedia/en/3/3d/The_Lion_King_poster.jpg',
    averageRating: 0,
    totalReviews: 0,
  },
  {
    title: 'Star Wars',
    description: 'Luke Skywalker joins forces with a Jedi Knight, a cocky pilot, a Wookiee and two droids to save the galaxy from the Empire\'s world-destroying battle station.',
    genre: ['Action', 'Adventure', 'Fantasy'],
    releaseYear: 1977,
    director: 'George Lucas',
    cast: ['Mark Hamill', 'Harrison Ford', 'Carrie Fisher'],
    poster: 'https://upload.wikimedia.org/wikipedia/en/8/87/StarWarsMoviePoster1977.jpg',
    averageRating: 0,
    totalReviews: 0,
  }
];

const importData = async () => {
  try {
    await Movie.deleteMany();
    await Movie.insertMany(sampleMovies);
    console.log('Movies Imported!');

    // Create/update the admin user (upsert so re-running never fails)
    const adminExists = await User.findOne({ email: 'admin@cinexd.com' });
    if (!adminExists) {
      await User.create({
        name: 'Admin',
        email: 'admin@cinexd.com',
        password: 'admin123',
        role: 'admin',
      });
      console.log('Admin user created  →  admin@cinexd.com / admin123');
    } else {
      console.log('Admin user already exists — skipped.');
    }

    console.log('Data Imported!');
    process.exit();
  } catch (error) {
    console.error(`Error: ${error.message}`);
    process.exit(1);
  }
};

importData();
