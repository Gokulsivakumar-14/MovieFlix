const authScreen = document.getElementById('authScreen');
const dashboard = document.getElementById('dashboard');
const loginForm = document.getElementById('loginForm');
const registerForm = document.getElementById('registerForm');
const switchToRegister = document.getElementById('switchToRegister');
const switchToLogin = document.getElementById('switchToLogin');
const loginName = document.getElementById('loginName');
const loginPassword = document.getElementById('loginPassword');
const registerName = document.getElementById('registerName');
const registerAge = document.getElementById('registerAge');
const registerDob = document.getElementById('registerDob');
const registerEmail = document.getElementById('registerEmail');
const registerPassword = document.getElementById('registerPassword');
const otpCard = document.getElementById('otpCard');
const sendOtpBtn = document.getElementById('sendOtpBtn');
const sendOtpBtnText = document.getElementById('sendOtpBtnText');
const otpSpinner = document.getElementById('otpSpinner');
const otpInputSection = document.getElementById('otpInputSection');
const otpInputs = document.querySelectorAll('.otp-digit');
const verifyOtpBtn = document.getElementById('verifyOtpBtn');
const otpErrorMsg = document.getElementById('otpErrorMsg');
const backToRegister = document.getElementById('backToRegister');
const otpMessage = document.getElementById('otpMessage');
const otpSendSection = document.getElementById('otpSendSection');
const otpCodeModal = document.getElementById('otpCodeModal');
const closeOtpCodeModal = document.getElementById('closeOtpCodeModal');
const otpCodeModalOkBtn = document.getElementById('otpCodeModalOkBtn');

let storedRegisterPayload = null; // Store registration payload during verification

const logoutBtn = document.getElementById('logoutBtn');
const userWelcome = document.getElementById('userWelcome');
const topTrendingPoster = document.getElementById('featuredPoster');
const featuredTitle = document.getElementById('featuredTitle');
const featuredDetails = document.getElementById('featuredDetails');
const movieGrid = document.getElementById('movieGrid');
const movieSectionTitle = document.getElementById('movieSectionTitle');
const navItems = document.querySelectorAll('.nav-item');
const movieModal = document.getElementById('movieModal');
const closeModal = document.getElementById('closeModal');
const modalPoster = document.getElementById('modalPoster');
const modalTitle = document.getElementById('modalTitle');
const modalMeta = document.getElementById('modalMeta');
const modalWatch = document.getElementById('modalWatch');
const modalSave = document.getElementById('modalSave');
const modalRate = document.getElementById('modalRate');
const ratingPanel = document.getElementById('ratingPanel');
const ratingInput = document.getElementById('ratingInput');
const ratingSubmit = document.getElementById('ratingSubmit');
const ratingFeedback = document.getElementById('ratingFeedback');
const watchFeatured = document.getElementById('watchFeatured');
const saveFeatured = document.getElementById('saveFeatured');
const modalDescription = document.getElementById('modalDescription');
const hamburgerMenu = document.getElementById('hamburgerMenu');
const sidebar = document.querySelector('.sidebar');

const movies = [
  {
    category: 'action',
    title: 'Extraction 2',
    director: 'Sam Hargrave',
    year: 2023,
    rating: 4.5,
    poster: 'https://c8.alamy.com/comp/2R8D0F4/extraction-2-us-character-poster-chris-hemsworth-2023-netflix-courtesy-everett-collection-2R8D0F4.jpg',
    description: 'Tyler Rake, a fearless black market mercenary, embarks on a dangerous mission to rescue the family of a ruthless Georgian gangster. As he navigates through the treacherous underworld of international crime, Rake must confront his past demons and make impossible choices. With high-stakes action sequences and intense confrontations, this sequel pushes the limits of survival and loyalty. The film delivers non-stop thrills as Rake fights against overwhelming odds to complete his mission.',
  },
  {
    category: 'action',
    title: 'Mad Max: Fury Road',
    director: 'George Miller',
    year: 2015,
    rating: 4.8,
    poster: 'https://image.tmdb.org/t/p/original/8tZYtuWezp8JbcsvHYO0O46tFbo.jpg',
    description: 'In a post-apocalyptic wasteland, Max Rockatansky is captured by the tyrannical Immortan Joe and forced to drive his war rig. When the rebellious Furiosa steals the rig and flees with Joe\'s wives, Max teams up with her in a high-speed chase across the desert. This visually stunning film features relentless action, breathtaking stunts, and a gripping story of rebellion and survival. George Miller\'s masterpiece redefines the action genre with its innovative cinematography and intense pursuit sequences.',
  },
  {
    category: 'action',
    title: 'The Dark Knight',
    director: 'Christopher Nolan',
    year: 2008,
    rating: 4.9,
    poster: 'https://image.tmdb.org/t/p/original/qJ2tW6WMUDux911r6m7haRef0WH.jpg',
    description: 'Batman, with the help of Lieutenant Jim Gordon and District Attorney Harvey Dent, continues his war on crime in Gotham City. When the Joker emerges as a new criminal mastermind, Batman faces his greatest challenge yet. The film explores themes of chaos, morality, and heroism as the Dark Knight must make difficult choices to protect the city. Heath Ledger\'s iconic performance as the Joker adds depth to this thrilling superhero saga.',
  },
  {
    category: 'action',
    title: 'John Wick',
    director: 'Chad Stahelski',
    year: 2014,
    rating: 4.6,
    poster: 'https://m.media-amazon.com/images/M/MV5BMTU2NjA1ODgzMF5BMl5BanBnXkFtZTgwMTM2MTI4MjE@._V1_.jpg',
    description: 'John Wick, a retired hitman seeking vengeance for the death of his beloved dog and the theft of his car, returns to his old life. As he hunts down the Russian mobsters responsible, Wick unleashes a torrent of violence and precision. This neo-noir action film showcases Keanu Reeves in a role that redefined modern action cinema. With its stylish fight choreography and relentless pace, John Wick sets the stage for an iconic franchise.',
  },
  {
    category: 'action',
    title: 'The Raid: Redemption',
    director: 'Gareth Evans',
    year: 2011,
    rating: 4.4,
    poster: 'https://m.media-amazon.com/images/M/MV5BOGUxM2Q0MzItZDRmYy00ZWY1LWFiNzctNmY3Njg2ODJjZWNmXkEyXkFqcGc@._V1_.jpg',
    description: 'A SWAT team led by Sergeant Jaka leads an assault on a high-rise apartment building controlled by a notorious drug lord. As they ascend floor by floor, the team faces increasingly dangerous criminals and brutal hand-to-hand combat. This Indonesian martial arts action film is renowned for its intense fight sequences and realistic portrayal of urban warfare. Gareth Evans directs a visceral experience that has influenced countless action films.',
  },
  {
    category: 'action',
    title: 'Mission: Impossible - Fallout',
    director: 'Christopher McQuarrie',
    year: 2018,
    rating: 4.7,
    poster: 'https://image.tmdb.org/t/p/original/g6a50yigKaPx1f0LRoRVib7I6Uf.jpg',
    description: 'Ethan Hunt and his IMF team must track down stolen plutonium before a nuclear disaster occurs. Facing off against a mysterious anarchist known as the Syndicate, Hunt engages in high-altitude skydiving and motorcycle chases. This installment features breathtaking action sequences and explores themes of trust and redemption. Tom Cruise\'s commitment to performing his own stunts elevates the film to new heights of excitement.',
  },
  {
    category: 'action',
    title: 'Gladiator',
    director: 'Ridley Scott',
    year: 2000,
    rating: 4.7,
    poster: 'https://image.tmdb.org/t/p/original/ty8TGRuvJLPUmAR1H1nRIsgwvim.jpg',
    description: 'Maximus, a Roman general, is betrayed and condemned to death by the corrupt Emperor Commodus. Surviving as a slave, he becomes a gladiator and seeks revenge in the Colosseum. This epic historical drama combines intense battle scenes with a powerful story of honor and vengeance. Russell Crowe delivers a commanding performance in this Oscar-winning film that redefined the sword-and-sandals genre.',
  },
  {
    category: 'action',
    title: 'The Matrix',
    director: 'The Wachowskis',
    year: 1999,
    rating: 4.8,
    poster: 'https://image.tmdb.org/t/p/original/f89U3ADr1oiB1s9GkdPOEpXUk5H.jpg',
    description: 'Neo, a computer hacker, discovers that the world he lives in is a simulation created by machines to subdue humanity. Recruited by Morpheus, Neo joins a rebellion to free mankind from this digital prison. This groundbreaking sci-fi action film revolutionized special effects and philosophical storytelling. Keanu Reeves stars as the chosen one in a battle between reality and illusion.',
  },
  {
    category: 'action',
    title: 'Casino Royale',
    director: 'Martin Campbell',
    year: 2006,
    rating: 4.5,
    poster: 'https://cdn.kinocheck.com/i/h8hpa30sv5.jpg',
    description: 'James Bond earns his 007 status by defeating a ruthless banker funding global terrorists. In this gritty reboot of the franchise, Bond faces physical and psychological challenges in high-stakes poker games and intense action sequences. Daniel Craig brings a new intensity to the iconic spy, blending espionage with thrilling confrontations. This film marks the beginning of a darker, more realistic Bond era.',
  },
  {
    category: 'action',
    title: 'Avengers: Endgame',
    director: 'Anthony Russo, Joe Russo',
    year: 2019,
    rating: 4.7,
    poster: 'https://image.tmdb.org/t/p/original/or06FN3Dka5tukK1e9sl16pB3iy.jpg',
    description: 'After the devastating events of Infinity War, the surviving Avengers embark on a desperate mission to reverse Thanos\' snap. Traveling through time and space, they gather allies for an epic final battle. This culmination of the Marvel Cinematic Universe delivers emotional depth alongside spectacular action. The film explores themes of sacrifice, hope, and unity in a universe-altering showdown.',
  },
  {
    category: 'comedy',
    title: 'The Grand Budapest Hotel',
    director: 'Wes Anderson',
    year: 2014,
    rating: 4.3,
    poster: 'https://m.media-amazon.com/images/I/71JiBJhmqFL.jpg',
    description: 'In the 1930s, concierge Gustave H. and his lobby boy Zero embark on a whimsical adventure involving theft, murder, and political intrigue. Set in a luxurious European hotel, this film blends humor with mystery in Wes Anderson\'s signature style. Ralph Fiennes delivers a charming performance as the eccentric concierge, navigating a series of outrageous events. The story unfolds through multiple timelines, creating a delightful and visually stunning narrative.',
  },
  {
    category: 'comedy',
    title: 'Guardians of the Galaxy',
    director: 'James Gunn',
    year: 2014,
    rating: 4.6,
    poster: 'https://play-lh.googleusercontent.com/uhQ4g7iKXEHfYZETDVU2vHtMw3ewy2pq1J6K-kUDogrXoOqZFBicaD00q3iBgWIfd4yu7l8T_IREVKz-TK_0',
    description: 'Peter Quill, a charismatic outlaw, assembles a ragtag team of misfits to protect a powerful orb from falling into the wrong hands. Featuring a killer soundtrack and witty banter, this space adventure combines humor with high-stakes action. Chris Pratt leads the Guardians in their quest to save the galaxy, forming unlikely friendships along the way. James Gunn\'s film brings Marvel\'s cosmic heroes to life with infectious energy.',
  },
  {
    category: 'comedy',
    title: 'Knives Out',
    director: 'Rian Johnson',
    year: 2019,
    rating: 4.4,
    poster: 'https://image.tmdb.org/t/p/original/9kg73Mg8WJKlB9Y2SAJzeDKAnuB.jpg',
    description: 'Detective Benoit Blanc investigates the suspicious death of mystery writer Harlan Thrombey. As he navigates the dysfunctional Thrombey family, secrets and motives unfold in this clever whodunit. Daniel Craig stars as the eccentric detective, bringing sharp wit to the investigation. Rian Johnson crafts a stylish murder mystery with social commentary and unexpected twists.',
  },
  {
    category: 'comedy',
    title: 'Superbad',
    director: 'Greg Mottola',
    year: 2007,
    rating: 4.1,
    poster: 'https://image.tmdb.org/t/p/original/ek8e8txUyUwd2BNqj6lFEerJfbq.jpg',
    description: 'Jonah and Ben, two high school friends, navigate the challenges of adolescence as they try to attend a party and impress their crushes. Their misadventures lead to hilarious and awkward situations involving fake IDs and unexpected encounters. This coming-of-age comedy captures the essence of teenage angst with sharp humor. Jonah Hill and Michael Cera deliver memorable performances in this cult classic.',
  },
  {
    category: 'comedy',
    title: 'The Nice Guys',
    director: 'Shane Black',
    year: 2016,
    rating: 4.2,
    poster: 'https://m.media-amazon.com/images/I/818LLmcuLxL._AC_UF1000,1000_QL80_.jpg',
    description: 'In 1970s Los Angeles, private investigator Holland March teams up with enforcer Jackson Healy to solve a missing person case. Their investigation uncovers a conspiracy involving pornography and corruption. This neo-noir comedy features witty dialogue and action-packed sequences. Ryan Gosling and Russell Crowe share great chemistry in this stylish throwback to classic detective films.',
  },
  {
    category: 'comedy',
    title: 'Jumanji: Welcome to the Jungle',
    director: 'Jake Kasdan',
    year: 2017,
    rating: 4.0,
    poster: 'https://miro.medium.com/1*_TduzBrQQkA2VP0mZrdVFA.jpeg',
    description: 'Four high school students are transported into a dangerous video game world where they must survive as their chosen avatars. Facing wild animals and treacherous environments, they learn to work together to escape. Dwayne Johnson leads the ensemble cast in this action-comedy adventure. The film blends humor with thrilling gameplay, creating an entertaining ride for all ages.',
  },
  {
    category: 'comedy',
    title: 'The Hangover',
    director: 'Todd Phillips',
    year: 2009,
    rating: 4.1,
    poster: 'https://m.media-amazon.com/images/M/MV5BNDI2MzBhNzgtOWYyOS00NDM2LWE0OGYtOGQ0M2FjMTI2NTllXkEyXkFqcGc@._V1_.jpg',
    description: 'Doug and his friends wake up in Las Vegas with no memory of the previous night\'s bachelor party. As they piece together the events, they discover a series of outrageous mishaps involving a tiger, a baby, and a missing groom. Bradley Cooper, Ed Helms, and Zach Galifianakis star in this hilarious comedy. The film captures the chaos of a wild night out with unforgettable characters.',
  },
  {
    category: 'comedy',
    title: 'Scott Pilgrim vs. the World',
    director: 'Edgar Wright',
    year: 2010,
    rating: 4.2,
    poster: 'https://images.squarespace-cdn.com/content/v1/5e7a8f6d95bc3643e73bc2e8/1620234828950-29PU5HFFU24K1QXZVTC8/MP_SPVTW_postercomic.jpeg',
    description: 'Scott Pilgrim must defeat his new girlfriend Ramona\'s seven evil exes in video game-style battles to win her heart. This action-comedy mixes romance, humor, and stylized fight sequences in a unique blend. Michael Cera stars as the slacker musician navigating love and combat. Edgar Wright\'s adaptation of the graphic novel captures the quirky energy of the source material.',
  },
  {
    category: 'comedy',
    title: 'Booksmart',
    director: 'Olivia Wilde',
    year: 2019,
    rating: 4.3,
    poster: 'https://m.media-amazon.com/images/M/MV5BOTM4MjFjOTAtYjBlZC00Mjg1LWFjMmUtMzYwOGNhNjljNTc0XkEyXkFqcGc@._V1_.jpg',
    description: 'Molly and Amy, two high-achieving high school seniors, decide to experience a wild night out before graduation. Their adventure leads to unexpected discoveries and self-realization. Kaitlyn Dever and Beanie Feldstein deliver standout performances in this coming-of-age story. Olivia Wilde directs a fresh take on teenage rebellion with humor and heart.',
  },
  {
    category: 'comedy',
    title: 'Mean Girls',
    director: 'Mark Waters',
    year: 2004,
    rating: 4.1,
    poster: 'https://assets.teenvogue.com/photos/656f9f23a4609e681daa9944/2:3/w_1922,h_2883,c_limit/MEANGIRLS_ONLINE_TEASER2_1SHT_MONTAGE.jpg',
    description: 'Cady Heron, homeschooled in Africa, enters the cutthroat world of high school social hierarchies. Influenced by the Plastics, she navigates friendship, betrayal, and self-discovery. Tina Fey\'s screenplay brings humor to teenage drama with iconic characters. Lindsay Lohan stars in this cult classic that captures the absurdity of adolescent cliques.',
  },
  {
    category: 'crime',
    title: 'Se7en',
    director: 'David Fincher',
    year: 1995,
    rating: 4.7,
    poster: 'https://image.tmdb.org/t/p/original/69Sns8WoET6CfaYlIkHbla4l7nC.jpg',
    description: 'Detectives Somerset and Mills investigate a series of murders inspired by the seven deadly sins. As they delve deeper, they confront the killer\'s twisted psyche and moral dilemmas. Brad Pitt and Morgan Freeman star in this dark psychological thriller. David Fincher\'s atmospheric direction creates a sense of impending doom in this crime classic.',
  },
  {
    category: 'crime',
    title: 'Heat',
    director: 'Michael Mann',
    year: 1995,
    rating: 4.6,
    poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTbZLAqU4Z0f8A6wGWtROE-Q4kVlv7WqFFQZg&s',
    description: 'Detective Vincent Hanna pursues master thief Neil McCauley in a tense game of cat and mouse across Los Angeles. Their parallel lives intersect in this methodical crime drama. Al Pacino and Robert De Niro deliver powerhouse performances in Michael Mann\'s stylish heist film. The film explores the thin line between law enforcement and criminality.',
  },
  {
    category: 'crime',
    title: 'Zodiac',
    director: 'David Fincher',
    year: 2007,
    rating: 4.2,
    poster: 'https://m.media-amazon.com/images/I/81oWA68b+XL._AC_UF1000,1000_QL80_.jpg',
    description: 'Investigative journalists and police become obsessed with catching the Zodiac killer in 1970s San Francisco. The case unfolds through real events and personal tolls. Jake Gyllenhaal, Robert Downey Jr., and Chloë Sevigny star in this meticulous thriller. David Fincher captures the frustration and intrigue of an unsolved mystery.',
  },
  {
    category: 'crime',
    title: 'The Godfather',
    director: 'Francis Ford Coppola',
    year: 1972,
    rating: 4.9,
    poster: 'https://image.tmdb.org/t/p/original/3bhkrj58Vtu7enYsRolD1fZdja1.jpg',
    description: 'Michael Corleone reluctantly joins his family\'s criminal empire after his father\'s assassination attempt. As he rises to power, he grapples with morality and loyalty in the mafia world. Marlon Brando and Al Pacino deliver iconic performances in this epic saga. Francis Ford Coppola\'s masterpiece explores the corrupting influence of power.',
  },
  {
    category: 'crime',
    title: 'The Departed',
    director: 'Martin Scorsese',
    year: 2006,
    rating: 4.5,
    poster: 'https://image.tmdb.org/t/p/original/7oWY8VDWW7thTzWh3OKYRkWUlD5.jpg',
    description: 'An undercover cop infiltrates the Irish mob while a mole rises in the police force. Their parallel investigations lead to a deadly game of deception. Leonardo DiCaprio, Matt Damon, and Jack Nicholson star in this intense crime thriller. Martin Scorsese directs a remake of Infernal Affairs with Boston grit.',
  },
  {
    category: 'crime',
    title: 'Pulp Fiction',
    director: 'Quentin Tarantino',
    year: 1994,
    rating: 4.8,
    poster: 'https://cdn.displate.com/artwork/270x380/2024-11-13/0bfa2d4b-2b26-43d5-a5ab-52f77d0b6875.jpg',
    description: 'Interconnected stories of crime and redemption unfold in Los Angeles, featuring hitmen, boxers, and diner robbers. Quentin Tarantino\'s nonlinear narrative weaves humor and violence. John Travolta, Samuel L. Jackson, and Uma Thurman star in this groundbreaking film. Pulp Fiction revolutionized modern cinema with its dialogue and style.',
  },
  {
    category: 'crime',
    title: 'Goodfellas',
    director: 'Martin Scorsese',
    year: 1990,
    rating: 4.8,
    poster: 'https://media.posterlounge.com/img/products/760000/751818/751818_poster.jpg',
    description: 'Henry Hill\'s rise through the ranks of the mob is chronicled from his teenage years to his downfall. Based on a true story, this film captures the glamour and brutality of organized crime. Ray Liotta, Robert De Niro, and Joe Pesci deliver unforgettable performances. Martin Scorsese\'s kinetic style brings the mafia world to vivid life.',
  },
  {
    category: 'crime',
    title: 'Sicario',
    director: 'Denis Villeneuve',
    year: 2015,
    rating: 4.3,
    poster: 'https://m.media-amazon.com/images/I/71ZK-vz+daL._AC_UF1000,1000_QL80_.jpg',
    description: 'FBI agent Kate Macer is recruited for a task force targeting a Mexican drug cartel. As she crosses into a moral gray area, she questions her role in the war on drugs. Emily Blunt stars in this tense crime thriller directed by Denis Villeneuve. The film explores the complexities of border violence and justice.',
  },
  {
    category: 'crime',
    title: 'Fargo',
    director: 'Joel Coen, Ethan Coen',
    year: 1996,
    rating: 4.4,
    poster: 'https://www.imdb.com/title/tt0116282/',
    description: 'A bumbling car salesman hires criminals to kidnap his wife for ransom, leading to a series of botched crimes. A pregnant police chief investigates the bizarre case in Minnesota. Frances McDormand won an Oscar for her role in this dark comedy-crime film. The Coen brothers blend humor with suspense in this quirky thriller.',
  },
  {
    category: 'crime',
    title: 'The Irishman',
    director: 'Martin Scorsese',
    year: 2019,
    rating: 4.2,
    poster: 'https://m.media-amazon.com/images/M/MV5BMTY2YThkNmQtOWJhYy00ZDc3LWEzOGEtMmQwNzM0YjFmZWIyXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    description: 'Frank Sheeran, a truck driver, becomes a hitman for the mob and befriends union leader Jimmy Hoffa. Their decades-long relationship unfolds against the backdrop of organized crime. Robert De Niro, Al Pacino, and Joe Pesci star in this epic crime drama. Martin Scorsese explores loyalty, betrayal, and the cost of a criminal life.',
  },
  {
    category: 'romance',
    title: 'La La Land',
    director: 'Damien Chazelle',
    year: 2016,
    rating: 4.5,
    poster: 'https://www.belarte.co.uk/cdn/shop/products/LaLaLand_2048x.jpg?v=1622308522',
    description: 'Aspiring actress Mia and jazz musician Sebastian fall in love while pursuing their dreams in Los Angeles. Their relationship faces challenges as they navigate ambition and reality. Emma Stone and Ryan Gosling star in this modern musical romance. Damien Chazelle blends classic Hollywood style with contemporary storytelling.',
  },
  {
    category: 'romance',
    title: 'Titanic',
    director: 'James Cameron',
    year: 1997,
    rating: 4.4,
    poster: 'https://tse4.mm.bing.net/th/id/OIP.oYxhZo6EoxN_kWGeuRs0CwHaKu?rs=1&pid=ImgDetMain&o=7&rm=3',
    description: 'A young aristocrat falls in love with a free-spirited artist aboard the ill-fated Titanic. As the ship sinks, their romance unfolds amidst tragedy and class differences. Leonardo DiCaprio and Kate Winslet star in this epic disaster romance. James Cameron\'s film combines historical drama with timeless love story.',
  },
  {
    category: 'romance',
    title: 'The Notebook',
    director: 'Nick Cassavetes',
    year: 2004,
    rating: 4.3,
    poster: 'https://m.media-amazon.com/images/I/91dXKp4WQJL._AC_UF1000,1000_QL80_.jpg',
    description: 'An elderly man reads a love story to a woman with dementia, recounting their youthful romance. Noah and Allie\'s relationship spans decades of passion and hardship. Ryan Gosling and Rachel McAdams star in this emotional drama. The film explores the enduring power of true love.',
  },
  {
    category: 'romance',
    title: 'Pride & Prejudice',
    director: 'Joe Wright',
    year: 2005,
    rating: 4.4,
    poster: 'https://m.media-amazon.com/images/M/MV5BYzNkMjRmZGMtODg1Ni00MjIxLWI4MTYtOGEwM2YyMmZiMjUzXkEyXkFqcGc@._V1_.jpg',
    description: 'Elizabeth Bennet navigates love, marriage, and social expectations in Regency England. Her initial prejudice against Mr. Darcy evolves into romance. Keira Knightley and Matthew Macfadyen star in this adaptation of Jane Austen\'s classic. Joe Wright\'s film captures the wit and charm of the beloved novel.',
  },
  {
    category: 'romance',
    title: 'Eternal Sunshine of the Spotless Mind',
    director: 'Michel Gondry',
    year: 2004,
    rating: 4.6,
    poster: 'https://m.media-amazon.com/images/I/71G7AybM3qL._AC_UF1000,1000_QL80_.jpg',
    description: 'Joel discovers his ex-girlfriend Clementine has erased him from her memory and decides to do the same. As the procedure unfolds, he relives their relationship and questions his decision. Jim Carrey and Kate Winslet star in this inventive sci-fi romance. Michel Gondry explores the complexities of love and memory.',
  },
  {
    category: 'romance',
    title: 'Before Sunrise',
    director: 'Richard Linklater',
    year: 1995,
    rating: 4.3,
    poster: 'https://m.media-amazon.com/images/M/MV5BZDZhZmI1ZTUtYWI3NC00NTMwLTk3NWMtNDc0OGNjM2I0ZjlmXkEyXkFqcGc@._V1_.jpg',
    description: 'American Jesse and French Céline meet on a train and spend a night walking through Vienna, sharing intimate conversations. Their brief encounter sparks a deep connection. Ethan Hawke and Julie Delpy star in this romantic drama. Richard Linklater\'s film captures the magic of spontaneous romance.',
  },
  {
    category: 'romance',
    title: 'Call Me by Your Name',
    director: 'Luca Guadagnino',
    year: 2017,
    rating: 4.5,
    poster: 'https://m.media-amazon.com/images/S/pv-target-images/d052cb8b7d6d4cc258ced5a7588067c1259be2119cc03af3fceaecd9a3846a31.jpg',
    description: 'Seventeen-year-old Elio spends a summer in Italy with his family and develops a romance with Oliver, a graduate student. Their passionate relationship explores first love and self-discovery. Timothée Chalamet and Armie Hammer star in this coming-of-age drama. Luca Guadagnino directs a sensual and poignant story.',
  },
  {
    category: 'romance',
    title: 'A Star Is Born',
    director: 'Bradley Cooper',
    year: 2018,
    rating: 4.4,
    poster: 'https://image.tmdb.org/t/p/original/wrFpXMNBRj2PBiN4Z5kix51XaIZ.jpg',
    description: 'Jackson Maine, a fading rock star, discovers talented singer Ally and helps launch her career. As she rises to fame, their relationship faces challenges. Bradley Cooper and Lady Gaga star in this musical drama. The film explores love, addiction, and the price of success.',
  },
  {
    category: 'romance',
    title: 'Silver Linings Playbook',
    director: 'David O. Russell',
    year: 2012,
    rating: 4.2,
    poster: 'https://m.media-amazon.com/images/M/MV5BMTM2MTI5NzA3MF5BMl5BanBnXkFtZTcwODExNTc0OA@@._V1_FMjpg_UX1000_.jpgg',
    description: 'Pat, recently released from a mental institution, meets Tiffany, a widow with her own struggles. They form an unlikely bond and enter a dance competition. Bradley Cooper and Jennifer Lawrence star in this romantic comedy-drama. David O. Russell explores mental health and second chances.',
  },
  {
    category: 'romance',
    title: 'Her',
    director: 'Spike Jonze',
    year: 2013,
    rating: 4.4,
    poster: 'https://m.media-amazon.com/images/M/MV5BMjA1Nzk0OTM2OF5BMl5BanBnXkFtZTgwNjU2NjEwMDE@._V1_.jpg',
    description: 'Theodore, a lonely writer, develops a relationship with Samantha, an advanced AI operating system. Their emotional connection challenges notions of love and companionship. Joaquin Phoenix voices the AI in this sci-fi romance. Spike Jonze explores technology\'s impact on human relationships.',
  },
  {
    category: 'thriller',
    title: 'Gone Girl',
    director: 'David Fincher',
    year: 2014,
    rating: 4.2,
    poster: 'https://m.media-amazon.com/images/I/91Ep21JWlfL._AC_UF1000,1000_QL80_.jpg',
    description: 'Nick Dunne\'s wife Amy disappears on their fifth anniversary, sparking a massive search and media circus. As evidence mounts against him, the truth unfolds in shocking twists. Ben Affleck and Rosamund Pike star in this psychological thriller. David Fincher masterfully builds suspense and explores marriage and deception.',
  },
  {
    category: 'thriller',
    title: 'Inception',
    director: 'Christopher Nolan',
    year: 2010,
    rating: 4.8,
    poster: 'https://m.media-amazon.com/images/M/MV5BMjExMjkwNTQ0Nl5BMl5BanBnXkFtZTcwNTY0OTk1Mw@@._V1_.jpg',
    description: 'Dom Cobb, a skilled thief, enters the dreams of others to steal secrets from their subconscious. Hired for an impossible job, he must plant an idea instead. Leonardo DiCaprio leads an ensemble cast in this mind-bending sci-fi thriller. Christopher Nolan explores dreams, reality, and the architecture of the mind.',
  },
  {
    category: 'thriller',
    title: 'Black Swan',
    director: 'Darren Aronofsky',
    year: 2010,
    rating: 4.3,
    poster: 'https://m.media-amazon.com/images/M/MV5BNzY2NzI4OTE5MF5BMl5BanBnXkFtZTcwMjMyNDY4Mw@@._V1_.jpg',
    description: 'Nina, a dedicated ballerina, is cast as the Swan Queen in Swan Lake, pushing her to embrace her dark side. As perfectionism turns to madness, reality blurs. Natalie Portman delivers an Oscar-winning performance in this psychological thriller. Darren Aronofsky explores ambition, sexuality, and the cost of artistry.',
  },
  {
    category: 'thriller',
    title: 'Shutter Island',
    director: 'Martin Scorsese',
    year: 2010,
    rating: 4.3,
    poster: 'https://m.media-amazon.com/images/M/MV5BN2FjNWExYzEtY2YzOC00YjNlLTllMTQtNmIwM2Q1YzBhOWM1XkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    description: 'U.S. Marshal Teddy Daniels arrives at Ashecliffe Hospital to investigate a patient\'s disappearance. As he delves deeper, he uncovers disturbing secrets about the institution. Leonardo DiCaprio stars in this psychological thriller based on Dennis Lehane\'s novel. Martin Scorsese creates an atmosphere of paranoia and unreliability.',
  },
  {
    category: 'thriller',
    title: 'Prisoners',
    director: 'Denis Villeneuve',
    year: 2013,
    rating: 4.2,
    poster: 'https://m.media-amazon.com/images/I/91Bw12NcSVL._AC_UF1000,1000_QL80_.jpg',
    description: 'When his daughter and her friend disappear, Keller Dover takes desperate measures to find them. As Detective Loki investigates, moral lines blur. Hugh Jackman and Jake Gyllenhaal star in this intense kidnapping thriller. Denis Villeneuve builds tension through complex characters and ethical dilemmas.',
  },
  {
    category: 'thriller',
    title: 'The Silence of the Lambs',
    director: 'Jonathan Demme',
    year: 1991,
    rating: 4.7,
    poster: 'https://image.tmdb.org/t/p/original/rplLJ2hPcOQmkFhTqUte0MkEaO2.jpg',
    description: 'FBI cadet Clarice Starling seeks the help of imprisoned cannibal Hannibal Lecter to catch serial killer Buffalo Bill. Their psychological cat-and-mouse game reveals dark secrets. Jodie Foster and Anthony Hopkins deliver iconic performances. Jonathan Demme\'s film won five Academy Awards.',
  },
  {
    category: 'thriller',
    title: 'No Country for Old Men',
    director: 'Joel Coen, Ethan Coen',
    year: 2007,
    rating: 4.5,
    poster: 'https://m.media-amazon.com/images/M/MV5BMjA5Njk3MjM4OV5BMl5BanBnXkFtZTcwMTc5MTE1MQ@@._V1_.jpg',
    description: 'Llewelyn Moss discovers millions in drug money and flees with it, pursued by ruthless killer Anton Chigurh. Sheriff Ed Tom Bell tries to restore order. Javier Bardem, Josh Brolin, and Tommy Lee Jones star in this adaptation of Cormac McCarthy\'s novel. The Coens create a tense, darkly humorous western thriller.',
  },
  {
    category: 'thriller',
    title: 'The Girl with the Dragon Tattoo',
    director: 'David Fincher',
    year: 2011,
    rating: 4.1,
    poster: 'https://m.media-amazon.com/images/M/MV5BMTczNDk4NTQ0OV5BMl5BanBnXkFtZTcwNDAxMDgxNw@@._V1_.jpg',
    description: 'Disgraced journalist Mikael Blomkvist is hired to investigate the disappearance of Harriet Vanger, niece of a wealthy industrialist. He teams up with Lisbeth Salander, a brilliant but troubled hacker. Together, they uncover a web of family secrets and murder. Rooney Mara and Daniel Craig star in this adaptation of Stieg Larsson\'s novel. David Fincher brings his signature style to this gripping mystery.',
  },
  {
    category: 'thriller',
    title: 'Nightcrawler',
    director: 'Dan Gilroy',
    year: 2014,
    rating: 4.2,
    poster: 'https://upload.wikimedia.org/wikipedia/en/d/d4/Nightcrawlerfilm.jpg',
    description: 'Lou Bloom, a driven but socially disconnected man, discovers the world of freelance crime journalism in Los Angeles. He begins filming violent incidents to sell to news stations, blurring ethical lines. Jake Gyllenhaal delivers a chilling performance as the ambitious protagonist. Dan Gilroy\'s film critiques media sensationalism and the American dream.',
  },
  {
    category: 'thriller',
    title: 'Oldboy',
    director: 'Park Chan-wook',
    year: 2003,
    rating: 4.4,
    poster: 'https://resizing.flixster.com/A4O8aEoaCjZEfnOEFvH8nUmxTtI=/ems.cHJkLWVtcy1hc3NldHMvbW92aWVzLzZjMjAzODE0LWQ3YTItNDg0NC1iMTY5LTIzOGJmZDM0ZTZjOC5qcGc=',
    description: 'Oh Dae-su is imprisoned in a private cell for 15 years without knowing why. Upon release, he has five days to uncover the truth behind his captivity. Choi Min-sik stars in this revenge thriller filled with twists. Park Chan-wook\'s film explores themes of vengeance, identity, and redemption in a brutal, stylized manner.',
  },
  {
    category: 'horror',
    title: 'Get Out',
    director: 'Jordan Peele',
    year: 2017,
    rating: 4.4,
    poster: 'https://m.media-amazon.com/images/M/MV5BMjUxMDQwNjcyNl5BMl5BanBnXkFtZTgwNzcwMzc0MTI@._V1_FMjpg_UX1000_.jpg',
    description: 'Chris Washington accompanies his girlfriend to meet her family, but soon discovers their sinister intentions. Trapped in a nightmare of racism and horror, he fights for survival. Daniel Kaluuya stars in Jordan Peele\'s debut film, blending social commentary with suspense. The film became a cultural phenomenon.',
  },
  {
    category: 'horror',
    title: 'A Quiet Place',
    director: 'John Krasinski',
    year: 2018,
    rating: 4.1,
    poster: 'https://m.media-amazon.com/images/I/A1zV1fxtMEL._AC_UF894,1000_QL80_.jpg',
    description: 'In a post-apocalyptic world, creatures hunt by sound, forcing a family to live in complete silence. When they have a child, their careful existence is threatened. Emily Blunt and John Krasinski star in this tense horror thriller. The film relies on atmosphere and sound design for maximum impact.',
  },
  {
    category: 'horror',
    title: 'Hereditary',
    director: 'Ari Aster',
    year: 2018,
    rating: 4.0,
    poster: 'https://m.media-amazon.com/images/I/619QdXiRReL._AC_UF1000,1000_QL80_.jpg',
    description: 'After the death of her secretive mother, Annie Graham and her family begin experiencing terrifying supernatural occurrences. As dark secrets emerge, they confront an ancient evil. Toni Collette delivers a powerful performance in this psychological horror film. Ari Aster\'s debut explores grief, family trauma, and demonic possession.',
  },
  {
    category: 'horror',
    title: 'The Conjuring',
    director: 'James Wan',
    year: 2013,
    rating: 4.3,
    poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSTxUTn8dSrCeq2QMDJHSh7PYLFN9VmViVOhw&s',
    description: 'Ed and Lorraine Warren, renowned paranormal investigators, take on a possessed farmhouse in 1971. As they uncover the house\'s dark history, they face unimaginable evil. Vera Farmiga and Patrick Wilson star in this supernatural horror film. James Wan builds tension through practical effects and real-life inspiration.',
  },
  {
    category: 'horror',
    title: 'It',
    director: 'Andy Muschietti',
    year: 2017,
    rating: 4.0,
    poster: 'https://m.media-amazon.com/images/M/MV5BYzUxM2VhOGItZTY2My00OTA4LWI4NjUtMDA5YWJjM2M2NDJjXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    description: 'In the town of Derry, seven children known as the Losers\' Club face their fears when they encounter Pennywise, a shape-shifting clown. As adults, they must confront the monster again. Bill Skarsgård plays the terrifying clown in this adaptation of Stephen King\'s novel. The film balances horror with themes of friendship and courage.',
  },
  {
    category: 'horror',
    title: 'Midsommar',
    director: 'Ari Aster',
    year: 2019,
    rating: 4.1,
    poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSgFHI9_dWqcsYC6SZphGQTWz0eIN28OzeOAg&s',
    description: 'Dani and Christian travel to Sweden for a midsummer festival with his friends, but the idyllic setting hides disturbing pagan traditions. As the sun never sets, tensions rise to horrifying levels. Florence Pugh and Jack Reynor star in this folk horror film. Ari Aster contrasts beauty with terror in this unsettling experience.',
  },
  {
    category: 'horror',
    title: 'The Shining',
    director: 'Stanley Kubrick',
    year: 1980,
    rating: 4.5,
    poster: 'https://m.media-amazon.com/images/M/MV5BNmM5ZThhY2ItOGRjOS00NzZiLWEwYTItNDgyMjFkOTgxMmRiXkEyXkFqcGc@._V1_FMjpg_UX1000_.jpg',
    description: 'Jack Torrance takes a job as winter caretaker at the isolated Overlook Hotel, bringing his family along. As cabin fever sets in, supernatural forces awaken. Jack Nicholson delivers a chilling performance as the descent into madness unfolds. Stanley Kubrick\'s masterpiece explores isolation, addiction, and the supernatural.',
  },
  {
    category: 'horror',
    title: 'Alien',
    director: 'Ridley Scott',
    year: 1979,
    rating: 4.4,
    poster: 'https://goldendiscs.ie/cdn/shop/files/MM00233642.jpg?v=1731601747',
    description: 'The crew of the commercial spaceship Nostromo responds to a distress signal on a distant planet. They discover a deadly extraterrestrial organism that hunts them one by one. Sigourney Weaver stars as Ripley in this groundbreaking sci-fi horror film. Ridley Scott creates tension through atmosphere and practical effects.',
  },
  {
    category: 'horror',
    title: 'The Exorcist',
    director: 'William Friedkin',
    year: 1973,
    rating: 4.5,
    poster: 'https://m.media-amazon.com/images/I/81uPSRxNpZL._UF1000,1000_QL80_.jpg',
    description: 'When young Regan begins exhibiting bizarre behavior, her mother seeks medical help, but soon turns to priests for an exorcism. Father Karras and Father Merrin battle the demon possessing her. Linda Blair\'s performance shocked audiences in this supernatural horror classic. William Friedkin builds unbearable tension.',
  },
  {
    category: 'horror',
    title: 'Halloween',
    director: 'John Carpenter',
    year: 1978,
    rating: 4.1,
    poster: 'https://image.tmdb.org/t/p/original/oZNPzxqM2s5DyVWab09NTQScDQt.jpg',
    description: 'On Halloween night in 1963, young Michael Myers murders his sister. Fifteen years later, he escapes from a mental institution and returns to Haddonfield to kill again. Jamie Lee Curtis stars as Laurie Strode in this slasher film. John Carpenter\'s minimalist style influenced countless horror movies.',
  },
  {
    category: 'oscar',
    title: 'Moonlight',
    director: 'Barry Jenkins',
    year: 2016,
    rating: 4.8,
    poster: 'https://m.media-amazon.com/images/M/MV5BNzQxNTIyODAxMV5BMl5BanBnXkFtZTgwNzQyMDA3OTE@._V1_FMjpg_UX1000_.jpg',
    description: 'A young African-American man grapples with his identity and sexuality while experiencing the everyday struggles of childhood, adolescence, and burgeoning adulthood. Moonlight won the Academy Award for Best Picture.',
  },
  {
    category: 'oscar',
    title: 'Hacksaw Ridge',
    director: 'Mel Gibson',
    year: 2016,
    rating: 4.7,
    poster: 'https://m.media-amazon.com/images/M/MV5BMjQ1NjM3MTUxNV5BMl5BanBnXkFtZTgwMDc5MTY5OTE@._V1_FMjpg_UX1000_.jpg',
    description: 'World War II American Army Medic Desmond T. Doss, who served during the Battle of Okinawa, refuses to kill people and becomes the first man in American history to receive the Medal of Honor without firing a shot. A remarkable true story and Oscar winner.',
  },
  {
    category: 'oscar',
    title: 'Arrival',
    director: 'Denis Villeneuve',
    year: 2016,
    rating: 4.6,
    poster: 'https://m.media-amazon.com/images/M/MV5BMTExMzU0ODcxNDheQTJeQWpwZ15BbWU4MDE1OTI4MzAy._V1_FMjpg_UX1000_.jpg',
    description: 'A linguist works with the military to communicate with alien lifeforms after twelve mysterious spacecraft appear around the world. A beautiful, cerebral sci-fi masterpiece that won an Academy Award for Best Sound Editing.',
  },
  {
    category: 'oscar',
    title: 'Oppenheimer',
    director: 'Christopher Nolan',
    year: 2023,
    rating: 4.9,
    poster: 'https://upload.wikimedia.org/wikipedia/donate/5/5b/Oppenheimer_poster.jpg',
    description: 'The story of American scientist, J. Robert Oppenheimer, and his role in the development of the atomic bomb. This cinematic juggernaut dominated the Academy Awards, winning Best Picture and Best Director among others.',
  },
  {
    category: 'oscar',
    title: 'Manchester by the Sea',
    director: 'Kenneth Lonergan',
    year: 2016,
    rating: 4.5,
    poster: 'https://m.media-amazon.com/images/M/MV5BMTYxMjk0NDg4Ml5BMl5BanBnXkFtZTgwODcyNjA5OTE@._V1_FMjpg_UX1000_.jpg',
    description: 'A depressed uncle is asked to take care of his teenage nephew after the boy\'s father dies. An emotionally resonant film that earned Casey Affleck the Oscar for Best Actor.',
  },
  {
    category: 'oscar',
    title: 'Bridge of Spies',
    director: 'Steven Spielberg',
    year: 2015,
    rating: 4.3,
    poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRe-C4v1W0RhHQu11swew_bXErJY53CYo2ktw&s',
    description: 'During the Cold War, an American lawyer is recruited to defend an arrested Soviet spy in court, and then help the CIA facilitate an exchange of the spy for the Soviet captured American U2 spy plane pilot. Mark Rylance won an Oscar for Best Supporting Actor.',
  },
  {
    category: 'oscar',
    title: 'Interstellar',
    director: 'Christopher Nolan',
    year: 2014,
    rating: 4.8,
    poster: 'https://m.media-amazon.com/images/M/MV5BYzdjMDAxZGItMjI2My00ODA1LTlkNzItOWFjMDU5ZDJlYWY3XkEyXkFqcGc@._V1_QL75_UX190_CR0,0,190,281_.jpg',
    description: 'A team of explorers travel through a wormhole in space in an attempt to ensure humanity\'s survival. Praised for its scientific accuracy and emotional depth, it won the Academy Award for Best Visual Effects.',
  },
  {
    category: 'oscar',
    title: 'Gravity',
    director: 'Alfonso Cuarón',
    year: 2013,
    rating: 4.6,
    poster: 'https://m.media-amazon.com/images/M/MV5BNjE5MzYwMzYxMF5BMl5BanBnXkFtZTcwOTk4MTk0OQ@@._V1_.jpg',
    description: 'Two astronauts work together to survive after an accident leaves them stranded in space. A visual milestone in cinema that swept the Oscars, winning 7 Academy Awards including Best Director.',
  },
  {
    category: 'oscar',
    title: 'Jana Nayagan',
    director: 'H.Vinoth',
    year: 2026,
    rating: 5.0,
    poster: 'https://c.saavncdn.com/827/Thalapathy-Kacheri-From-Jana-Nayagan-Tamil-2025-20251108151003-500x500.jpg',
    description: 'The story follows ASP Thalapathy Vetri Kondan IPS (played by Vijay), a former police officer who is drawn back into a larger struggle after years of being away. The conflict is reignited by a "child’s unspoken fear," which reopens old wounds and forces Vetri into a battle that transcends personal revenge',
  },

  {
    category: 'oscar',
    title: 'Dhurandhar',
    director: 'Aditya Dhar',
    year: 2026,
    rating: 5.0,
    poster: 'https://m.media-amazon.com/images/M/MV5BMzFiNTVkZjYtM2I3Yi00MGNjLWEyYTAtMGViNGExZmMzMGMzXkEyXkFqcGc@._V1_.jpg',
    description: 'An elite Indian intelligence officer (R. Madhavan) launches a high-stakes covert mission to dismantle international terror networks. Undercover agent Hamza (Ranveer Singh) infiltrates the brutal Lyari underworld in Karachi, rising through the ranks to gain the trust of powerful kingpins. Navigating a world of betrayal and political corruption, Hamza works to expose the deep-seated nexus between criminal syndicates and intelligence agencies. The story culminates in a gritty, high-octane battle to prevent a catastrophic strike against India, setting the stage for a larger war',
  },
  {
    category: 'series',
    title: 'Chernobyl',
    director: 'Johan Renck',
    year: 2019,
    rating: 4.8,
    poster: 'https://images.fandango.com/ImageRenderer/820/0/redesign/static/img/default_poster.png/0/images/masterrepository/fandango/225751/Chernobyl1986-2021.jpg',
    description: 'In April 1986, an explosion at the Chernobyl nuclear power plant in the Union of Soviet Socialist Republics becomes one of the world\'s worst man-made catastrophes.'
  },
  {
    category: 'series',
    title: 'Breaking Bad',
    director: 'Vince Gilligan',
    year: 2008,
    rating: 4.9,
    poster: 'https://uniqq.art/cdn/shop/files/5edfe61f-5f59-4ba3-9100-b74d4a40077d.jpg?v=1743674649',
    description: 'A chemistry teacher diagnosed with inoperable lung cancer turns to manufacturing and selling methamphetamine with a former student in order to secure his family\'s future.'
  },
  {
    category: 'series',
    title: 'Dark',
    director: 'Baran bo Odar',
    year: 2017,
    rating: 4.8,
    poster: 'https://resizing.flixster.com/lpJkDxnEFNQT1OWJjnmYfvpAHJ0=/ems.cHJkLWVtcy1hc3NldHMvdHZzZXJpZXMvUlRUVjI2NjgyOS53ZWJw',
    description: 'A family saga with a supernatural twist, set in a German town where the disappearance of two young children exposes the relationships among four families.'
  },
  {
    category: 'series',
    title: 'Peaky Blinders',
    director: 'Steven Knight',
    year: 2013,
    rating: 4.8,
    poster: 'https://posterwa.com/cdn/shop/products/PB5.jpg?v=1682618708',
    description: 'A gangster family epic set in 1900s England, centering on a gang who sew razor blades in the peaks of their caps, and their fierce boss Tommy Shelby.'
  },
  {
    category: 'series',
    title: 'Better Call Saul',
    director: 'Vince Gilligan',
    year: 2015,
    rating: 4.9,
    poster: 'https://image.tmdb.org/t/p/original/5czxtWqG9HAbYU8ycdlAYdJ62PH.jpg',
    description: 'The trials and tribulations of criminal lawyer Jimmy McGill in the years leading up to his fateful run-in with Walter White and Jesse Pinkman.'
  },
  {
    category: 'series',
    title: 'Stranger Things',
    director: 'The Duffer Brothers',
    year: 2016,
    rating: 4.7,
    poster: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRP9Hcd7MnPJjOtz5ueIpGy0eWVgMf46lyisg&s',
    description: 'When a young boy disappears, his mother, a police chief and his friends must confront terrifying supernatural forces in order to get him back.'
  },
  {
    category: 'series',
    title: 'Succession',
    director: 'Jesse Armstrong',
    year: 2018,
    rating: 4.8,
    poster: 'https://m.media-amazon.com/images/M/MV5BYTY4YTVkY2QtMjRmOS00YzliLWIxOWQtMTdkOTVkN2UzODNmXkEyXkFqcGc@._V1_.jpg',
    description: 'The Roy family is known for controlling the biggest media and entertainment company in the world. However, their world changes when their father steps down from the company.'
  },
  {
    category: 'series',
    title: 'Scam 1992',
    director: 'Hansal Mehta',
    year: 2020,
    rating: 4.8,
    poster: 'https://m.media-amazon.com/images/M/MV5BNGRkOTVjODgtNTBmZS00MDQ3LWE3ZjQtM2ZiNDQ3OWJkMjM2XkEyXkFqcGc@._V1_.jpg',
    description: 'Set in 1980s and 90s Bombay, it follows the life of Harshad Mehta, a stockbroker who took the stock market to dizzying heights and his catastrophic downfall.'
  },
  {
    category: 'series',
    title: 'The Walking Dead',
    director: 'Frank Darabont',
    year: 2010,
    rating: 4.1,
    poster: 'https://m.media-amazon.com/images/I/51OAdm-lkAL._AC_UF894,1000_QL80_.jpg',
    description: 'Sheriff Deputy Rick Grimes wakes up from a coma to learn the world is in ruins and must lead a group of survivors to stay alive.'
  },
  {
    category: 'series',
    title: '1899',
    director: 'Baran bo Odar',
    year: 2022,
    rating: 4.3,
    poster: 'https://images.ctfassets.net/4cd45et68cgf/4g2KWWsb3asC3VQVYS2eSs/3d1520b9ef5dac16f7ee6b06da3b3e73/DE_1899S1_Main_Vertical_27x40_RGB_PRE.jpg?w=2000',
    description: 'Multinational immigrants traveling from the old continent to the new encounter a nightmarish riddle aboard a second ship adrift on the open sea.'
  }
];

let activeCategory = 'all';
let currentUser = null;
let selectedMovie = null;


const TRAILER_MAP = {
  "Extraction 2": "Y27Or9qLtRI",
  "Mad Max: Fury Road": "hEJnMQG9ea8",
  "The Dark Knight": "EXeTwQWrcwY",
  "John Wick": "C0BMx-qxsP4",
  "The Raid: Redemption": "m6Q7KnWRpQA",
  "Mission: Impossible - Fallout": "wb49-oV0F78",
  "Gladiator": "P5ieIbInFpg",
  "The Matrix": "vKQi3bBA1y8",
  "Casino Royale": "3fcRGRjV8l8",
  "Avengers: Endgame": "TcMBFSGVi1c",
  "The Grand Budapest Hotel": "1Fg5iWmQjwk",
  "Guardians of the Galaxy": "d96cjJhvlMA",
  "Knives Out": "qGqiHJTsRkQ",
  "Superbad": "4eaZ_adqwHY",
  "The Nice Guys": "GQR5zsLHbYg",
  "Jumanji: Welcome to the Jungle": "2Qz5gEsxKQA",
  "The Hangover": "tcdUjAy6250",
  "Scott Pilgrim vs. the World": "7wd5KEaO3kY",
  "Booksmart": "UedTcufyHRQ",
  "Mean Girls": "oDU84nmSDZY",
  "Se7en": "znmZoVgFjVY",
  "Heat": "2GfZl4kuVNI",
  "Zodiac": "yNncHPl1nSI",
  "The Godfather": "UaVTIH8mujA",
  "The Departed": "iojhqm0JYi4",
  "Pulp Fiction": "s7EdQ4FqbhY",
  "Goodfellas": "2ilzidi_J8Q",
  "Sicario": "7XLQ1c_m3HA",
  "Fargo": "h2tY8JH9tY4",
  "The Irishman": "WHXxVmeGQUc",
  "La La Land": "0pdqf4P9MB8",
  "Titanic": "CHekzSiZycY",
  "The Notebook": "yDJIcYE32NU",
  "Pride & Prejudice": "1dYv5u6v55Y",
  "Eternal Sunshine of the Spotless Mind": "07-3nRfG4rE",
  "Before Sunrise": "25v7N34_y-Y",
  "Call Me by Your Name": "Z9AYPxH5NTM",
  "A Star Is Born": "nTxKFyX3A30",
  "Silver Linings Playbook": "Lj5_FhLaGQQ",
  "Her": "ne6p6MfLBUM",
  "Gone Girl": "2-_-1nJf8Vg",
  "Inception": "YoHD9XEInc0",
  "Black Swan": "5jaI1XOB-F8",
  "Shutter Island": "5iaYLCip5Qk",
  "Prisoners": "bpXfcT7nyME",
  "The Silence of the Lambs": "W6Mm8Sbe__o",
  "No Country for Old Men": "38A__WT3-o0",
  "The Girl with the Dragon Tattoo": "WVLvMg62RPA",
  "Nightcrawler": "uPfKdM074Es",
  "Oldboy": "2HkjrJ6IK5E",
  "Get Out": "DxEEyKB1S3E",
  "A Quiet Place": "WR7cc5t7tv8",
  "Hereditary": "V6wWKNij_1M",
  "The Conjuring": "k10ETZ41q5o",
  "It": "FnCdOQsX5kc",
  "Midsommar": "1VnghhyW7JE",
  "The Shining": "5Cb3ik6zP2I",
  "Alien": "jQ5lWy9wJA4",
  "The Exorcist": "YDGw1MTEe9k",
  "Halloween": "T5ke9ipElPk",
  "Moonlight": "9NJj12tJzIQ",
  "Hacksaw Ridge": "s2-1U1Np0Ew",
  "Arrival": "tFMo3UJ4B4g",
  "Oppenheimer": "uYPbbksJxIg",
  "Manchester by the Sea": "gsVoT1OM8zQ",
  "Bridge of Spies": "mBBuzHrZBro",
  "Interstellar": "zSWdZAToEsQ",
  "Gravity": "OiTiKOy59oA",
  "Chernobyl": "s9APLXM9Ei8",
  "Breaking Bad": "HhesaQXLuRY",
  "Dark": "rrwycJ08PSA",
  "Peaky Blinders": "oVzVdvGIC7U",
  "Better Call Saul": "HN4oydykJFc",
  "Stranger Things": "b9EkMc79ZSU",
  "Succession": "OzYxJVAFOOM",
  "Scam 1992": "XXsn2LgMvAU",
  "The Walking Dead": "sfAc2U20uyg",
  "1899": "p7OUQ9U2qIw",
  "Jana Nayagan": "fJaAYcERf3Y",
  "Dhurandhar": "yeq1yUi9q3Y"
};

function getTrailerUrl(movie) {
  if (!movie) return '';
  const id = TRAILER_MAP[movie.title];
  if (id) {
    return `https://www.youtube.com/watch?v=${id}`;
  }
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(movie.title + ' ' + (movie.year || '') + ' official trailer')}`;
}

const API_BASE = "https://movieflix-backend-dmkr.onrender.com";

async function fetchSavedMovies(userId) {
  try {
    const res = await fetch(`${API_BASE}/api/users/${userId}/saved-movies`);
    const data = await res.json();

    if (data.success && data.savedMovies) {
      return data.savedMovies.map(title => movies.find(m => m.title === title)).filter(Boolean);
    }
  } catch (err) {
    console.error('Error fetching saved movies:', err);
  }
  return [];
}

async function saveMovieToDB(movieTitle) {
  try {
    const res = await fetch(`${API_BASE}/api/users/${currentUser.id}/saved-movies`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ movie_title: movieTitle })
    });
    const data = await res.json();
    return res.ok && data.success;
  } catch (err) {
    console.error('Error saving movie:', err);
    return false;
  }
}

async function deleteMovieFromDB(movieTitle) {
  try {
    const res = await fetch(`${API_BASE}/api/users/${currentUser.id}/saved-movies/${encodeURIComponent(movieTitle)}`, {
      method: 'DELETE'
    });
    const data = await res.json();
    return res.ok && data.success;
  } catch (err) {
    console.error('Error deleting movie:', err);
    return false;
  }
}

function setLoggedInUser(user) {
  currentUser = user;
  localStorage.setItem('movieflixLoggedIn', JSON.stringify(user));
}

function getLoggedInUser() {
  return JSON.parse(localStorage.getItem('movieflixLoggedIn') || 'null');
}

function showDashboard() {
  authScreen.classList.add('hidden');
  dashboard.classList.remove('hidden');
  userWelcome.textContent = `Hello, ${currentUser.name}`;
  startTrendingRotation();
  renderMovies();
}

function showLogin() {
  document.getElementById('loginCard').classList.remove('hidden');
  document.getElementById('registerCard').classList.add('hidden');
  otpCard.classList.add('hidden');
  authScreen.classList.remove('auth-screen--register');
}

function showRegister() {
  document.getElementById('loginCard').classList.add('hidden');
  document.getElementById('registerCard').classList.remove('hidden');
  otpCard.classList.add('hidden');
  authScreen.classList.add('auth-screen--register');
}

let currentFeaturedMovie = null;
let featuredInterval = null;

function renderFeatured(movie) {
  if (!movie) {
    movie = currentFeaturedMovie || movies[0];
  }
  currentFeaturedMovie = movie;

  // Quick fade out/in effect for the poster
  topTrendingPoster.style.opacity = '0.7';
  setTimeout(() => {
    topTrendingPoster.style.backgroundImage = `url('${movie.poster}')`;
    topTrendingPoster.style.opacity = '1';
  }, 150);

  featuredTitle.textContent = movie.title;
  featuredDetails.textContent = `${movie.year} • Directed by ${movie.director} • Rating ${movie.rating}/5`;
}

function startTrendingRotation() {
  if (featuredInterval) clearInterval(featuredInterval);
  // Pick some highly rated movies to feature and shuffle them
  const topMovies = movies.filter(m => m.rating >= 4.4).sort(() => 0.5 - Math.random());
  if (topMovies.length === 0) return;

  let index = 0;
  renderFeatured(topMovies[index]);

  featuredInterval = setInterval(() => {
    index = (index + 1) % topMovies.length;
    renderFeatured(topMovies[index]);
  }, 5000);
}
const searchInput = document.getElementById('searchInput');

if (searchInput) {
  searchInput.addEventListener('input', (e) => {
    const val = e.target.value.trim();
    if (val) {
      document.getElementById('topTrending').classList.add('hidden');
      document.querySelector('.movie-grid-section').classList.remove('hidden');
      document.getElementById('suggestQuiz').classList.add('hidden');
      const profileSection = document.getElementById('profileSection');
      if (profileSection) profileSection.classList.add('hidden');
      renderMovies(val);
    } else {
      setActiveCategory(activeCategory);
    }
  });
}

function renderMovies(searchTerm = '') {
  let list = [];
  if (searchTerm) {
    list = movies.filter(m => m.title.toLowerCase().includes(searchTerm.toLowerCase()) || m.director.toLowerCase().includes(searchTerm.toLowerCase()));
    movieSectionTitle.textContent = `Search Results for "${searchTerm}"`;
  } else {
    list = activeCategory === 'all'
      ? [...movies].sort(() => 0.5 - Math.random()).slice(0, 15)
      : movies.filter((movie) => movie.category === activeCategory).slice(0, 10000);

    movieSectionTitle.textContent = activeCategory === 'all'
      ? 'Recommended Movies'
      : `${activeCategory.charAt(0).toUpperCase() + activeCategory.slice(1)} Movies`;
  }

  movieGrid.innerHTML = '';
  if (list.length === 0) {
    movieGrid.innerHTML = '<p style="color: rgba(255,255,255,0.6); grid-column: 1 / -1;">No movies found.</p>';
    return;
  }
  list.forEach((movie) => {
    const card = document.createElement('article');
    card.className = 'movie-card';
    card.innerHTML = `
      <div class="movie-card__poster" style="background-image: url('${movie.poster}')"></div>
      <div class="movie-card__details">
        <h4 class="movie-card__title">${movie.title}</h4>
        <p class="movie-card__meta">${movie.director} • ${movie.year}</p>
        <p class="movie-card__rating">Rating: ${movie.rating}/5</p>
      </div>
    `;
    card.addEventListener('click', () => openModal(movie));
    movieGrid.appendChild(card);
  });
}

function setActiveCategory(category) {
  activeCategory = category;
  navItems.forEach((item) => item.classList.toggle('active', item.dataset.category === category));

  document.getElementById('topTrending').classList.add('hidden');
  document.querySelector('.movie-grid-section').classList.add('hidden');
  document.getElementById('suggestQuiz').classList.add('hidden');

  const profileSection = document.getElementById('profileSection');
  if (profileSection) profileSection.classList.add('hidden');

  if (category === 'suggest') {
    document.getElementById('suggestQuiz').classList.remove('hidden');
    startSuggestQuiz();
  } else if (category === 'suggest-results') {
    document.querySelector('.movie-grid-section').classList.remove('hidden');
  } else if (category === 'profile') {
    if (profileSection) profileSection.classList.remove('hidden');
    renderProfile();
  } else {
    document.getElementById('topTrending').classList.remove('hidden');
    document.querySelector('.movie-grid-section').classList.remove('hidden');
    renderMovies();
  }
}

function renderProfile() {
  document.getElementById('profileName').textContent = currentUser.name || 'N/A';
  document.getElementById('profileAge').textContent = currentUser.age || 'N/A';
  document.getElementById('profileDob').textContent = currentUser.dob || 'N/A';
  document.getElementById('profileEmail').textContent = currentUser.email || 'N/A';
  const profilePassword = document.getElementById('profilePassword');
  if (profilePassword) {
    profilePassword.textContent = currentUser.password || 'N/A';
  }

  const savedGrid = document.getElementById('savedMovieGrid');
  const noSavedMsg = document.getElementById('noSavedMoviesMsg');
  savedGrid.innerHTML = '';

  const saved = currentUser.savedMovies || [];
  if (saved.length === 0) {
    noSavedMsg.classList.remove('hidden');
  } else {
    noSavedMsg.classList.add('hidden');
    saved.forEach((movie) => {
      const card = document.createElement('article');
      card.className = 'movie-card';
      card.innerHTML = `
        <div class="movie-card__poster" style="background-image: url('${movie.poster}')"></div>
        <div class="movie-card__details">
          <h4 class="movie-card__title">${movie.title}</h4>
          <p class="movie-card__meta">${movie.director} • ${movie.year}</p>
          <div style="display: flex; justify-content: space-between; align-items: center; margin-top: 8px;">
            <p class="movie-card__rating" style="margin: 0;">Rating: ${movie.rating}/5</p>
            <button class="remove-saved-btn">Remove</button>
          </div>
        </div>
      `;
      card.addEventListener('click', () => openModal(movie));
      card.querySelector('.remove-saved-btn').addEventListener('click', async (e) => {
        e.stopPropagation();
        const success = await deleteMovieFromDB(movie.title);
        if (success) {
          currentUser.savedMovies = currentUser.savedMovies.filter(m => m.title !== movie.title);
          setLoggedInUser(currentUser);
          renderProfile();
        } else {
          alert('Failed to remove movie from database');
        }
      });
      savedGrid.appendChild(card);
    });
  }

  renderWatchTimeGraph();
}

function renderWatchTimeGraph() {
  const chartContainer = document.getElementById('watchTimeChart');
  if (!chartContainer) return;
  chartContainer.innerHTML = '';

  if (!currentUser.watchActivity) {
    currentUser.watchActivity = [
      { day: 'Mon', minutes: Math.floor(Math.random() * 80) + 20 },
      { day: 'Tue', minutes: Math.floor(Math.random() * 80) + 20 },
      { day: 'Wed', minutes: Math.floor(Math.random() * 80) + 20 },
      { day: 'Thu', minutes: Math.floor(Math.random() * 80) + 20 },
      { day: 'Fri', minutes: Math.floor(Math.random() * 120) + 40 },
      { day: 'Sat', minutes: Math.floor(Math.random() * 180) + 60 },
      { day: 'Sun', minutes: Math.floor(Math.random() * 180) + 60 }
    ];
  }

  const maxTime = Math.max(...currentUser.watchActivity.map(d => d.minutes), 60);

  currentUser.watchActivity.forEach(data => {
    const heightPercent = (data.minutes / maxTime) * 100;
    const group = document.createElement('div');
    group.className = 'bar-group';

    group.innerHTML = `
      <div class="bar" style="height: 0px;" data-value="${data.minutes}"></div>
      <div class="bar-label">${data.day}</div>
    `;

    chartContainer.appendChild(group);

    setTimeout(() => {
      group.querySelector('.bar').style.height = `${Math.max(10, (heightPercent / 100) * 150)}px`;
    }, 100);
  });
}

function openModal(movie) {
  selectedMovie = movie;
  movieModal.classList.remove('hidden');
  modalPoster.style.backgroundImage = `url('${movie.poster}')`;
  modalTitle.textContent = movie.title;
  modalMeta.textContent = `${movie.year} • ${movie.director} • Rating ${movie.rating}/5`;
  modalDescription.textContent = movie.description;
  ratingPanel.classList.add('hidden');
  ratingFeedback.classList.add('hidden');
}

function closeMovieModal() {
  movieModal.classList.add('hidden');
}

async function handleMovieAction(action) {
  if (!selectedMovie) return;
  if (action === 'watch') {
    const url = getTrailerUrl(selectedMovie);
    if (url) {
      window.open(url, '_blank');
    } else {
      alert(`Enjoy watching ${selectedMovie.title}!`);
    }
  } else if (action === 'save') {
    if (!currentUser.savedMovies) currentUser.savedMovies = [];
    if (!currentUser.savedMovies.find(m => m.title === selectedMovie.title)) {
      const success = await saveMovieToDB(selectedMovie.title);
      if (success) {
        currentUser.savedMovies.push(selectedMovie);
        setLoggedInUser(currentUser);
        if (typeof renderProfile === "function") {
          renderProfile();
        }
        alert('Movie saved successfully');
      } else {
        alert('Failed to save movie to database');
      }
    } else {
      alert('Movie already saved');
    }
  } else if (action === 'rate') {
    ratingPanel.classList.remove('hidden');
    ratingInput.focus();
  }
}

function submitRating() {
  const value = Number(ratingInput.value);
  if (!value || value < 1 || value > 5) {
    ratingFeedback.textContent = 'Please enter a valid rating from 1 to 5.';
    ratingFeedback.classList.remove('hidden');
    return;
  }
  selectedMovie.rating = parseFloat(value.toFixed(1));
  ratingFeedback.textContent = `You rated ${selectedMovie.title} ${selectedMovie.rating}/5.`;
  ratingFeedback.classList.remove('hidden');
  renderMovies();
  if (currentFeaturedMovie) renderFeatured(currentFeaturedMovie);
}

loginForm.addEventListener('submit', async (event) => {
  event.preventDefault();
  const payload = {
    name: loginName.value,
    password: loginPassword.value
  };

  try {
    const res = await fetch(`${API_BASE}/api/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload)
    });

    const data = await res.json();
    if (res.ok && data.success) {
      const userObj = data.user;
      userObj.savedMovies = await fetchSavedMovies(userObj.id);
      setLoggedInUser(userObj);
      showDashboard();
    } else {
      alert(data.error || 'Login failed. Check your name and password.');
    }
  } catch (err) {
    console.error('Login error:', err);
    alert('An error occurred during login.');
  }
});

function resetOtpScreen() {
  otpInputs.forEach(input => input.value = '');
  sendOtpBtn.disabled = false;
  sendOtpBtnText.textContent = 'SEND OTP CODE';
  otpSpinner.classList.add('hidden');
  otpInputSection.classList.add('hidden');
  otpSendSection.classList.remove('hidden');
  otpMessage.classList.remove('hidden');
  otpErrorMsg.classList.add('hidden');
  otpErrorMsg.textContent = '';
  otpMessage.textContent = 'Press the button below to receive your verification code.';
}

registerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  
  storedRegisterPayload = {
    name: registerName.value,
    age: parseInt(registerAge.value),
    dob: registerDob.value,
    email: registerEmail.value,
    password: registerPassword.value
  };

  document.getElementById('registerCard').classList.add('hidden');
  otpCard.classList.remove('hidden');
  authScreen.classList.remove('auth-screen--register');
  resetOtpScreen();
});

sendOtpBtn.addEventListener('click', () => {
  sendOtpBtn.disabled = true;
  otpSpinner.classList.remove('hidden');
  sendOtpBtnText.textContent = 'Sending...';

  setTimeout(() => {
    otpSpinner.classList.add('hidden');
    sendOtpBtnText.textContent = 'OTP Sent';
    
    // Show the custom styled OTP Code Modal
    otpCodeModal.classList.remove('hidden');
    
    otpMessage.classList.add('hidden');
    otpSendSection.classList.add('hidden');
    
    otpInputSection.classList.remove('hidden');
    if (otpInputs.length > 0) {
      otpInputs[0].focus();
    }
  }, 4000);
});

otpInputs.forEach((input, index) => {
  input.addEventListener('input', (e) => {
    const val = e.target.value;
    e.target.value = val.replace(/[^0-9]/g, '');
    if (e.target.value.length === 1) {
      if (index < otpInputs.length - 1) {
        otpInputs[index + 1].focus();
      }
    }
  });

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Backspace') {
      if (input.value === '') {
        if (index > 0) {
          otpInputs[index - 1].focus();
          otpInputs[index - 1].value = '';
        }
      } else {
        input.value = '';
      }
      e.preventDefault();
    } else if (e.key === 'ArrowLeft') {
      if (index > 0) {
        otpInputs[index - 1].focus();
      }
    } else if (e.key === 'ArrowRight') {
      if (index < otpInputs.length - 1) {
        otpInputs[index + 1].focus();
      }
    }
  });

  input.addEventListener('paste', (e) => {
    e.preventDefault();
    const pasteData = (e.clipboardData || window.clipboardData).getData('text').trim();
    if (/^\d{5}$/.test(pasteData)) {
      otpInputs.forEach((otpInput, i) => {
        otpInput.value = pasteData[i];
      });
      otpInputs[4].focus();
    }
  });
});

verifyOtpBtn.addEventListener('click', async () => {
  const enteredOtp = Array.from(otpInputs).map(input => input.value).join('');
  
  if (enteredOtp === '24726') {
    otpErrorMsg.style.color = '#2ecc71';
    otpErrorMsg.textContent = 'Verification Successful! Completing registration...';
    otpErrorMsg.classList.remove('hidden');

    try {
      const res = await fetch(`${API_BASE}/api/register`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(storedRegisterPayload)
      });

      const data = await res.json();
      if (res.ok && data.success) {
        const newUser = data.user;
        newUser.savedMovies = [];
        setLoggedInUser(newUser);
        showDashboard();
      } else {
        otpErrorMsg.style.color = '#e50914';
        otpErrorMsg.textContent = data.error || 'Registration failed.';
        otpErrorMsg.classList.remove('hidden');
      }
    } catch (err) {
      console.error('Registration error:', err);
      otpErrorMsg.style.color = '#e50914';
      otpErrorMsg.textContent = 'An error occurred during registration.';
      otpErrorMsg.classList.remove('hidden');
    }
  } else {
    otpErrorMsg.style.color = '#e50914';
    otpErrorMsg.textContent = 'Invalid OTP. Please try again.';
    otpErrorMsg.classList.remove('hidden');
  }
});

backToRegister.addEventListener('click', () => {
  otpCard.classList.add('hidden');
  document.getElementById('registerCard').classList.remove('hidden');
  authScreen.classList.add('auth-screen--register');
});

// Event listeners to close the styled OTP Code Modal
function closeOtpCodeModalFunction() {
  otpCodeModal.classList.add('hidden');
}
if (closeOtpCodeModal) {
  closeOtpCodeModal.addEventListener('click', closeOtpCodeModalFunction);
}
if (otpCodeModalOkBtn) {
  otpCodeModalOkBtn.addEventListener('click', closeOtpCodeModalFunction);
}
if (otpCodeModal) {
  otpCodeModal.addEventListener('click', (event) => {
    if (event.target === otpCodeModal) {
      closeOtpCodeModalFunction();
    }
  });
}

switchToRegister.addEventListener('click', showRegister);
switchToLogin.addEventListener('click', showLogin);
logoutBtn.addEventListener('click', () => {
  openLogoutModal();
});

navItems.forEach((item) => {
  item.addEventListener('click', () => {
    setActiveCategory(item.dataset.category);
    if (hamburgerMenu) {
      hamburgerMenu.classList.remove('active');
      sidebar.classList.remove('active');
    }
  });
});

if (hamburgerMenu) {
  hamburgerMenu.addEventListener('click', () => {
    hamburgerMenu.classList.toggle('active');
    sidebar.classList.toggle('active');
  });

  document.addEventListener('click', (event) => {
    if (!sidebar.contains(event.target) && !hamburgerMenu.contains(event.target)) {
      hamburgerMenu.classList.remove('active');
      sidebar.classList.remove('active');
    }
  });
}

closeModal.addEventListener('click', closeMovieModal);
movieModal.addEventListener('click', (event) => {
  if (event.target === movieModal) closeMovieModal();
});
modalWatch.addEventListener('click', () => handleMovieAction('watch'));
modalSave.addEventListener('click', () => handleMovieAction('save'));
modalRate.addEventListener('click', () => handleMovieAction('rate'));
ratingSubmit.addEventListener('click', submitRating);
watchFeatured.addEventListener('click', () => {
  if (currentFeaturedMovie) {
    const url = getTrailerUrl(currentFeaturedMovie);
    if (url) {
      window.open(url, '_blank');
    } else {
      alert(`Enjoy watching ${currentFeaturedMovie.title}!`);
    }
  }
});
saveFeatured.addEventListener('click', async () => {
  if (!currentFeaturedMovie) return;
  if (!currentUser.savedMovies) currentUser.savedMovies = [];
  if (!currentUser.savedMovies.find(m => m.title === currentFeaturedMovie.title)) {
    const success = await saveMovieToDB(currentFeaturedMovie.title);
    if (success) {
      currentUser.savedMovies.push(currentFeaturedMovie);
      setLoggedInUser(currentUser);
      alert('Movie saved successfully');
    } else {
      alert('Failed to save movie to database');
    }
  } else {
    alert('Movie already saved');
  }
});

const initialUser = getLoggedInUser();
if (initialUser) {
  currentUser = initialUser;
  fetchSavedMovies(currentUser.id).then(savedMovies => {
    currentUser.savedMovies = savedMovies;
    showDashboard();
  }).catch(() => {
    showDashboard();
  });
} else {
  showLogin();
  dashboard.classList.add('hidden');
}

let quizState = { mood: null, occasion: null, genres: [] };

function startSuggestQuiz() {
  quizState = { mood: null, occasion: null, genres: [] };
  document.querySelectorAll('.quiz-btn-emoji, .quiz-btn-list, .quiz-btn-genre').forEach(btn => btn.classList.remove('selected'));
  showQuizStep(1);
}

function showQuizStep(step) {
  document.getElementById('quizStep1').classList.add('hidden');
  document.getElementById('quizStep2').classList.add('hidden');
  document.getElementById('quizStep3').classList.add('hidden');
  document.getElementById(`quizStep${step}`).classList.remove('hidden');
}

document.querySelectorAll('.quiz-btn-emoji').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.quiz-btn-emoji').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    quizState.mood = btn.dataset.val;
  });
});

document.querySelectorAll('.quiz-btn-list').forEach(btn => {
  btn.addEventListener('click', () => {
    document.querySelectorAll('.quiz-btn-list').forEach(b => b.classList.remove('selected'));
    btn.classList.add('selected');
    quizState.occasion = btn.dataset.val;
  });
});

document.querySelectorAll('.quiz-btn-genre').forEach(btn => {
  btn.addEventListener('click', () => {
    btn.classList.toggle('selected');
    const val = btn.dataset.val;
    if (quizState.genres.includes(val)) {
      quizState.genres = quizState.genres.filter(g => g !== val);
    } else {
      quizState.genres.push(val);
    }
  });
});

document.getElementById('nextStep1').addEventListener('click', () => {
  if (!quizState.mood) return alert('Please select how you are feeling!');
  showQuizStep(2);
});

document.getElementById('backStep2').addEventListener('click', () => showQuizStep(1));
document.getElementById('nextStep2').addEventListener('click', () => {
  if (!quizState.occasion) return alert('Please select your occasion!');
  showQuizStep(3);
});

document.getElementById('backStep3').addEventListener('click', () => showQuizStep(2));
document.getElementById('finishQuiz').addEventListener('click', () => {
  if (quizState.genres.length === 0) return alert('Please select at least one genre!');

  let suggested = movies.filter(m => quizState.genres.includes(m.category));
  if (suggested.length === 0) {
    suggested = movies.slice(0, 4);
  }
  suggested = suggested.sort(() => 0.5 - Math.random()).slice(0, 12);

  setActiveCategory('suggest-results');
  const movieSectionTitle = document.getElementById('movieSectionTitle');
  movieSectionTitle.textContent = 'Here are our top suggestions for you!';

  const movieGrid = document.getElementById('movieGrid');
  movieGrid.innerHTML = '';

  suggested.forEach((movie) => {
    const card = document.createElement('article');
    card.className = 'movie-card';
    card.innerHTML = `
      <div class="movie-card__poster" style="background-image: url('${movie.poster}')"></div>
      <div class="movie-card__details">
        <h4 class="movie-card__title">${movie.title}</h4>
        <p class="movie-card__meta">${movie.director} • ${movie.year}</p>
        <p class="movie-card__rating">Rating: ${movie.rating}/5</p>
      </div>
    `;
    card.addEventListener('click', () => openModal(movie));
    movieGrid.appendChild(card);
  });
});

// Custom alert modal functionality to replace standard window.alert
const customAlertEl = document.getElementById('customAlert');
const customAlertMessageEl = document.getElementById('customAlertMessage');
const closeCustomAlertBtn = document.getElementById('closeCustomAlert');
const customAlertOkBtn = document.getElementById('customAlertOkBtn');

// Store original alert
const originalAlert = window.alert;

// Override alert globally
window.alert = function(message) {
  if (customAlertEl && customAlertMessageEl) {
    customAlertMessageEl.textContent = message;
    customAlertEl.classList.remove('hidden');
  } else {
    // Fallback if DOM elements aren't initialized yet
    originalAlert(message);
  }
};

function closeCustomAlertModal() {
  if (customAlertEl) {
    customAlertEl.classList.add('hidden');
  }
}

// Add event listeners for custom alert modal
if (closeCustomAlertBtn) {
  closeCustomAlertBtn.addEventListener('click', closeCustomAlertModal);
}
if (customAlertOkBtn) {
  customAlertOkBtn.addEventListener('click', closeCustomAlertModal);
}
if (customAlertEl) {
  customAlertEl.addEventListener('click', (event) => {
    if (event.target === customAlertEl) {
      closeCustomAlertModal();
    }
  });
}

// Logout modal DOM elements
const logoutModalEl = document.getElementById('logoutModal');
const holdToLogoutBtn = document.getElementById('holdToLogoutBtn');
const cancelLogoutBtn = document.getElementById('cancelLogoutBtn');

let holdTimer = null;

function openLogoutModal() {
  if (logoutModalEl) {
    logoutModalEl.classList.remove('hidden');
  }
}

function closeLogoutModal() {
  if (logoutModalEl) {
    logoutModalEl.classList.add('hidden');
  }
  resetHold();
}

function doLogout() {
  closeLogoutModal();
  
  // Original logout logic
  localStorage.removeItem('movieflixLoggedIn');
  currentUser = null;
  if (featuredInterval) clearInterval(featuredInterval);
  dashboard.classList.add('hidden');
  authScreen.classList.remove('hidden');
  showLogin();
  loginForm.reset();
}

function startHold(e) {
  e.preventDefault();
  if (!holdToLogoutBtn) return;
  
  holdToLogoutBtn.classList.add('holding');
  
  // Set 3-second timer to trigger logout
  holdTimer = setTimeout(() => {
    doLogout();
  }, 3000);
}

function resetHold() {
  if (holdToLogoutBtn) {
    holdToLogoutBtn.classList.remove('holding');
  }
  if (holdTimer) {
    clearTimeout(holdTimer);
    holdTimer = null;
  }
}

// Bind events to show/hide logout modal
if (cancelLogoutBtn) {
  cancelLogoutBtn.addEventListener('click', closeLogoutModal);
}
if (logoutModalEl) {
  logoutModalEl.addEventListener('click', (event) => {
    if (event.target === logoutModalEl) {
      closeLogoutModal();
    }
  });
}

// Press and Hold events for holdToLogoutBtn (mouse & touch support)
if (holdToLogoutBtn) {
  // Mouse events
  holdToLogoutBtn.addEventListener('mousedown', startHold);
  holdToLogoutBtn.addEventListener('mouseup', resetHold);
  holdToLogoutBtn.addEventListener('mouseleave', resetHold);

  // Touch events for mobile support
  holdToLogoutBtn.addEventListener('touchstart', startHold, { passive: false });
  holdToLogoutBtn.addEventListener('touchend', resetHold);
  holdToLogoutBtn.addEventListener('touchcancel', resetHold);
}
