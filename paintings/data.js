/* Fact Trail: Paintings data
   ----------------------------------------------------------------------------
   PAINTINGS = possible daily answers. Only use paintings that are in the
   public domain (old enough that the picture shown at the end is free to use).
     n   title (what players type)       y   year painted (roughly is fine)
     by  artist                          from  artist's country
     mv  movement or style               at    where it hangs
     w   Wikipedia page for the picture shown at the end (optional; defaults to n)
     h/m/e  2 hard, 2 medium, 2 easy clues (add a 3rd to any if you like)
     a   other titles players might type (optional)
   EXTRAS = paintings players can guess that are never the answer
   (n, y, by, from, mv). Spell artists and movements identically everywhere.
*/

const PAINTINGS = [
{n:"Mona Lisa",y:1503,by:"Leonardo da Vinci",from:"Italy",mv:"High Renaissance",at:"Louvre, Paris",
 h:["It was stolen in 1911 and missing for more than two years.","Its sitter has no visible eyebrows."],
 m:["Its sitter is believed to be Lisa Gherardini, a Florentine merchant's wife.","It hangs behind protective glass in the Louvre."],
 e:["It's famous for its mysterious smile.","Leonardo da Vinci painted it."],a:["La Gioconda","La Joconde"]},

{n:"The Last Supper",y:1498,by:"Leonardo da Vinci",from:"Italy",mv:"High Renaissance",at:"Santa Maria delle Grazie, Milan",w:"The Last Supper (Leonardo)",
 h:["Its artist tried an experimental technique, so it began flaking within decades.","A doorway was later cut through the bottom of it."],
 m:["It's painted on the wall of a monastery dining hall in Milan.","It captures the moment Jesus says one of his followers will betray him."],
 e:["Jesus and his twelve apostles sit at a long table.","Leonardo da Vinci painted it."],a:["Last Supper"]},

{n:"Lady with an Ermine",y:1490,by:"Leonardo da Vinci",from:"Italy",mv:"High Renaissance",at:"National Museum, Kraków",
 h:["It's one of only four surviving portraits of women by its artist.","It was taken during World War II and later returned to Poland."],
 m:["It hangs in Kraków, Poland.","Its sitter is believed to be Cecilia Gallerani."],
 e:["A young woman holds a white, weasel-like animal.","It's by Leonardo da Vinci."]},

{n:"The School of Athens",y:1511,by:"Raphael",from:"Italy",mv:"High Renaissance",at:"Apostolic Palace, Vatican City",
 h:["Its artist is believed to have painted himself in it, looking out at the viewer.","One brooding figure is thought to be modeled on Michelangelo."],
 m:["It's painted directly on a wall in the Vatican.","Plato and Aristotle stand at its center."],
 e:["Famous ancient Greek thinkers gather in a grand hall.","It's by Raphael."],a:["School of Athens"]},

{n:"Girl with a Pearl Earring",y:1665,by:"Johannes Vermeer",from:"Netherlands",mv:"Dutch Golden Age",at:"Mauritshuis, The Hague",
 h:["Some researchers think its 'pearl' may really be polished tin or glass.","It's not a portrait of a known person but a study of a face, called a 'tronie'."],
 m:["It's nicknamed the 'Mona Lisa of the North'.","It hangs in the Mauritshuis in The Hague."],
 e:["A girl in a blue and yellow turban glances over her shoulder.","It's by Johannes Vermeer."]},

{n:"The Milkmaid",y:1658,by:"Johannes Vermeer",from:"Netherlands",mv:"Dutch Golden Age",at:"Rijksmuseum, Amsterdam",w:"The Milkmaid (Vermeer)",
 h:["Its blue comes from expensive ultramarine made from the stone lapis lazuli.","Only about 35 paintings by its artist are known today."],
 m:["It hangs in the Rijksmuseum in Amsterdam.","It shows a kitchen maid at work in a quiet, sunlit room."],
 e:["A woman carefully pours milk from a jug.","It's by Johannes Vermeer."],a:["Milkmaid"]},

{n:"The Night Watch",y:1642,by:"Rembrandt",from:"Netherlands",mv:"Dutch Golden Age",at:"Rijksmuseum, Amsterdam",
 h:["It was trimmed on all four sides in 1715 to fit a wall.","Its nickname came later, when dark varnish made it look like a night scene."],
 m:["It hangs in the Rijksmuseum in Amsterdam.","It shows a city militia company getting ready to march."],
 e:["It's a huge group portrait by Rembrandt.","Its title suggests a nighttime scene."],a:["Night Watch"]},

{n:"The Laughing Cavalier",y:1624,by:"Frans Hals",from:"Netherlands",mv:"Dutch Golden Age",at:"Wallace Collection, London",
 h:["Its subject isn't really laughing, just smirking.","Its famous title was only given in the 1800s."],
 m:["It hangs in the Wallace Collection in London.","Its subject's embroidered sleeve is covered in tiny symbols."],
 e:["A man with an upturned mustache smiles at you.","It's by Frans Hals."],a:["Laughing Cavalier"]},

{n:"Arnolfini Portrait",y:1434,by:"Jan van Eyck",from:"Belgium",mv:"Northern Renaissance",at:"National Gallery, London",
 h:["A round mirror in it reflects two more figures in the doorway.","Above the mirror, the artist wrote that he 'was here'."],
 m:["It's one of the most famous early oil paintings.","It hangs in the National Gallery in London."],
 e:["A couple stands in a room with a small dog at their feet.","It's by Jan van Eyck."],a:["The Arnolfini Portrait","Arnolfini Wedding"]},

{n:"The Hunters in the Snow",y:1565,by:"Pieter Bruegel the Elder",from:"Belgium",mv:"Northern Renaissance",at:"Kunsthistorisches Museum, Vienna",
 h:["It was one of a series showing different times of the year.","Skaters fill the frozen ponds in the valley below."],
 m:["It hangs in the Kunsthistorisches Museum in Vienna.","Its artist was a Flemish painter famous for village scenes."],
 e:["Tired hunters and their dogs trudge back to a snowy village.","It's by Pieter Bruegel the Elder."],a:["Hunters in the Snow"]},

{n:"The Tower of Babel",y:1563,by:"Pieter Bruegel the Elder",from:"Belgium",mv:"Northern Renaissance",at:"Kunsthistorisches Museum, Vienna",w:"The Tower of Babel (Bruegel)",
 h:["Its tower is modeled on Rome's Colosseum.","Hundreds of tiny workers are busy all over it."],
 m:["It hangs in the Kunsthistorisches Museum in Vienna.","It shows a Bible story about building a tower up to heaven."],
 e:["A huge, unfinished spiral tower rises by the sea.","It's by Pieter Bruegel the Elder."],a:["Tower of Babel"]},

{n:"Las Meninas",y:1656,by:"Diego Velázquez",from:"Spain",mv:"Baroque",at:"Prado, Madrid",
 h:["Its artist painted himself standing at a big canvas inside it.","A mirror at the back reflects the king and queen."],
 m:["It hangs in the Prado in Madrid.","Picasso painted 58 versions of it."],
 e:["A young Spanish princess stands with her maids of honor.","It's by Diego Velázquez."],a:["The Maids of Honour"]},

{n:"The Parasol",y:1777,by:"Francisco Goya",from:"Spain",mv:"Rococo",at:"Prado, Madrid",w:"The Parasol",
 h:["It was designed as a model for a royal tapestry.","Its artist later became famous for much darker paintings."],
 m:["It hangs in the Prado in Madrid.","A small dog rests in the woman's lap."],
 e:["A young man holds a green parasol over a seated woman.","It's by Francisco Goya."],a:["Parasol"]},

{n:"The Swing",y:1767,by:"Jean-Honoré Fragonard",from:"France",mv:"Rococo",at:"Wallace Collection, London",w:"The Swing (Fragonard)",
 h:["Another painter turned the commission down before this artist took it.","A statue of Cupid holds a finger to its lips."],
 m:["It hangs in the Wallace Collection in London.","It's a famous example of the playful Rococo style."],
 e:["A woman in a frilly pink dress flies high on a swing, kicking off a shoe.","It's by Jean-Honoré Fragonard."],a:["Swing"]},

{n:"The Blue Boy",y:1770,by:"Thomas Gainsborough",from:"England",mv:"Rococo",at:"Huntington Library, California",
 h:["X-rays show it was painted over another portrait.","Its sale to an American in 1921 caused an outcry in Britain."],
 m:["It hangs at the Huntington in San Marino, California.","Its subject wears clothes in a style from a century earlier."],
 e:["A boy poses in a shimmering blue satin outfit.","It's by Thomas Gainsborough."],a:["Blue Boy"]},

{n:"Wanderer above the Sea of Fog",y:1818,by:"Caspar David Friedrich",from:"Germany",mv:"Romanticism",at:"Hamburger Kunsthalle, Hamburg",
 h:["Its rocks are based on real mountains in Saxony.","Its main figure is seen only from behind."],
 m:["It hangs in the Kunsthalle in Hamburg.","It's an icon of German Romanticism."],
 e:["A man stands on a rocky peak looking out over fog.","It's by Caspar David Friedrich."],a:["Wanderer Above the Sea of Fog","The Wanderer"]},

{n:"The Hay Wain",y:1821,by:"John Constable",from:"England",mv:"Romanticism",at:"National Gallery, London",
 h:["It won a gold medal at the Paris Salon of 1824.","The cottage in it still stands in Suffolk."],
 m:["It hangs in the National Gallery in London.","It shows the River Stour near Flatford Mill."],
 e:["A horse-drawn wagon stands in a shallow river.","It's by John Constable."],a:["Hay Wain"]},

{n:"The Fighting Temeraire",y:1839,by:"J. M. W. Turner",from:"England",mv:"Romanticism",at:"National Gallery, London",
 h:["Its artist called it his 'darling'.","It appears on the Bank of England's £20 note."],
 m:["It hangs in the National Gallery in London.","It was voted Britain's greatest painting in a 2005 poll."],
 e:["A small steam tug tows an old sailing warship at sunset.","It's by J. M. W. Turner."],a:["Fighting Temeraire"]},

{n:"The Ninth Wave",y:1850,by:"Ivan Aivazovsky",from:"Russia",mv:"Romanticism",at:"State Russian Museum, St Petersburg",
 h:["Its title comes from a sailors' legend that the ninth wave is the biggest.","Its artist painted around 6,000 works, mostly of the sea."],
 m:["It hangs in the State Russian Museum in St Petersburg.","Survivors cling to a broken mast after a storm."],
 e:["Shipwreck survivors face a towering wave at sunrise.","It's by Ivan Aivazovsky."],a:["Ninth Wave"]},

{n:"Washington Crossing the Delaware",y:1851,by:"Emanuel Leutze",from:"United States",mv:"Romanticism",at:"Metropolitan Museum of Art, New York",w:"Washington Crossing the Delaware (1851 paintings)",
 h:["It was painted in Germany.","The flag in it hadn't been designed yet at the time of the crossing."],
 m:["It hangs in the Metropolitan Museum of Art in New York.","The crossing it shows happened on Christmas night, 1776."],
 e:["A general stands in a rowboat crossing an icy river.","Its hero became the first US president."]},

{n:"The Great Wave off Kanagawa",y:1831,by:"Hokusai",from:"Japan",mv:"Ukiyo-e",at:"Many museums (it's a print)",
 h:["It's a woodblock print, so thousands of copies were made.","Its rich blue came from Prussian blue, a pigment then new to Japan."],
 m:["Mount Fuji looks tiny in the background.","It's part of a series called 'Thirty-six Views of Mount Fuji'."],
 e:["A giant wave curls over small boats.","It's by Hokusai."],a:["The Great Wave","Great Wave"]},

{n:"Ophelia",y:1852,by:"John Everett Millais",from:"England",mv:"Pre-Raphaelite",at:"Tate Britain, London",w:"Ophelia (Millais)",
 h:["Its model posed in a bathtub for hours and caught a bad cold.","Its artist painted the riverbank outdoors for months before adding the figure."],
 m:["It hangs at Tate Britain in London.","It shows a character from Shakespeare's Hamlet."],
 e:["A young woman floats in a stream surrounded by flowers.","It's by John Everett Millais."]},

{n:"The Gleaners",y:1857,by:"Jean-François Millet",from:"France",mv:"Realism",at:"Musée d'Orsay, Paris",
 h:["Some critics of its time saw it as a dangerous political statement.","Its artist was known for painting farm workers with dignity."],
 m:["It hangs in the Musée d'Orsay in Paris.","Three women stoop to pick up grain left after the harvest."],
 e:["Peasant women gather stray wheat in a field.","It's by Jean-François Millet."],a:["Gleaners"]},

{n:"The Rocky Mountains, Lander's Peak",y:1863,by:"Albert Bierstadt",from:"United States",mv:"Hudson River School",at:"Metropolitan Museum of Art, New York",
 h:["Its artist sketched the scene while traveling with a government survey expedition.","It's more than 3 meters wide."],
 m:["It hangs in the Metropolitan Museum of Art in New York.","A Shoshone camp sits below the mountains in it."],
 e:["A huge, glowing view of mountains in the American West.","It's by Albert Bierstadt."],a:["Lander's Peak","The Rocky Mountains"]},

{n:"Whistler's Mother",y:1871,by:"James McNeill Whistler",from:"United States",mv:"Realism",at:"Musée d'Orsay, Paris",
 h:["Its official title is 'Arrangement in Grey and Black No. 1'.","Its sitter is said to have stepped in after the planned model didn't show up."],
 m:["It hangs in the Musée d'Orsay in Paris.","It appeared on a US Mother's Day stamp in 1934."],
 e:["An older woman in black sits in profile in a chair.","Its nickname includes the word 'mother'."],a:["Arrangement in Grey and Black No. 1"]},

{n:"Snap the Whip",y:1872,by:"Winslow Homer",from:"United States",mv:"Realism",at:"Butler Institute of American Art, Ohio",
 h:["Two versions exist, one in Ohio and one in New York.","Its artist also worked as an illustrator for Harper's Weekly."],
 m:["A red one-room schoolhouse stands behind the players.","It was painted a few years after the Civil War."],
 e:["Barefoot boys hold hands and swing each other in a field game.","It's by Winslow Homer."]},

{n:"Impression, Sunrise",y:1872,by:"Claude Monet",from:"France",mv:"Impressionism",at:"Musée Marmottan Monet, Paris",
 h:["A critic mocked its title and accidentally named an art movement.","It was stolen in 1985 and recovered in 1990."],
 m:["It hangs in the Musée Marmottan Monet in Paris.","It shows the port of Le Havre."],
 e:["An orange sun glows over a hazy harbor.","It's by Claude Monet."],a:["Impression Sunrise"]},

{n:"The Ballet Class",y:1874,by:"Edgar Degas",from:"France",mv:"Impressionism",at:"Musée d'Orsay, Paris",w:"The Ballet Class (Degas, Musée d'Orsay)",
 h:["The teacher in it was a real ballet master, Jules Perrot.","Its artist made more than 1,500 works about dancers."],
 m:["It hangs in the Musée d'Orsay in Paris.","It's set in a rehearsal room of the Paris Opera."],
 e:["Young ballerinas in tutus listen to their teacher.","It's by Edgar Degas."],a:["Ballet Class","The Dance Class"]},

{n:"Paris Street; Rainy Day",y:1877,by:"Gustave Caillebotte",from:"France",mv:"Impressionism",at:"Art Institute of Chicago",
 h:["It's more than 2 meters tall.","Its artist was also a wealthy collector who left Impressionist paintings to France."],
 m:["It hangs in the Art Institute of Chicago.","It shows streets newly rebuilt in a big modernization of Paris."],
 e:["Well-dressed people with umbrellas cross a wet Paris street.","It's by Gustave Caillebotte."],a:["Paris Street Rainy Day","Paris Street"]},

{n:"Luncheon of the Boating Party",y:1881,by:"Pierre-Auguste Renoir",from:"France",mv:"Impressionism",at:"Phillips Collection, Washington, D.C.",
 h:["Its artist's future wife plays with a little dog in it.","A collector paid $125,000 for it in 1923."],
 m:["It hangs in the Phillips Collection in Washington, D.C.","It's set on a restaurant balcony beside the Seine."],
 e:["Friends relax after lunch under a striped awning.","It's by Pierre-Auguste Renoir."],a:["The Luncheon of the Boating Party"]},

{n:"A Sunday Afternoon on the Island of La Grande Jatte",y:1886,by:"Georges Seurat",from:"France",mv:"Post-Impressionism",at:"Art Institute of Chicago",
 h:["Its artist spent about two years on it.","A woman in it walks a monkey on a leash."],
 m:["It hangs in the Art Institute of Chicago.","It's made entirely of tiny dots of color."],
 e:["Parisians relax in a park on an island in the Seine.","It's by Georges Seurat."],a:["La Grande Jatte","Sunday Afternoon on the Island of La Grande Jatte"]},

{n:"The Lady of Shalott",y:1888,by:"John William Waterhouse",from:"England",mv:"Pre-Raphaelite",at:"Tate Britain, London",w:"The Lady of Shalott (Waterhouse)",
 h:["Its artist painted the same character three times.","In the story it tells, the woman is under a mysterious curse."],
 m:["It hangs at Tate Britain in London.","It's based on a poem by Alfred, Lord Tennyson."],
 e:["A woman in white drifts downriver in a boat.","It's by John William Waterhouse."],a:["Lady of Shalott"]},

{n:"Sunflowers",y:1888,by:"Vincent van Gogh",from:"Netherlands",mv:"Post-Impressionism",at:"National Gallery, London",w:"Sunflowers (Van Gogh series)",
 h:["Its artist painted it to decorate a room for a visiting friend.","Several versions hang in museums around the world."],
 m:["The best-known version hangs in the National Gallery in London.","It was painted in Arles, in the south of France."],
 e:["Yellow flowers in a vase against a yellow background.","It's by Vincent van Gogh."],a:["The Sunflowers"]},

{n:"Café Terrace at Night",y:1888,by:"Vincent van Gogh",from:"Netherlands",mv:"Post-Impressionism",at:"Kröller-Müller Museum, Netherlands",
 h:["It was the first time its artist painted a starry sky.","The café in it still exists in Arles."],
 m:["It hangs in the Kröller-Müller Museum in the Netherlands.","Its artist painted it on the spot, at night."],
 e:["A café glows yellow under a starry night sky.","It's by Vincent van Gogh."],a:["Cafe Terrace at Night"]},

{n:"The Starry Night",y:1889,by:"Vincent van Gogh",from:"Netherlands",mv:"Post-Impressionism",at:"Museum of Modern Art, New York",
 h:["It shows the view from its artist's window at a hospital in southern France.","Its artist painted it from memory during the day."],
 m:["It hangs at the Museum of Modern Art in New York.","A dark, flame-like cypress tree rises in front."],
 e:["Swirling stars glow over a sleepy village.","It's by Vincent van Gogh."],a:["Starry Night"]},

{n:"The Scream",y:1893,by:"Edvard Munch",from:"Norway",mv:"Expressionism",at:"National Museum, Oslo",
 h:["One version was stolen in 2004 and found two years later.","A faint pencil note on it was confirmed in 2021 to be its artist's own."],
 m:["Its artist made several versions, in paint and pastel.","It's in Oslo, Norway."],
 e:["A figure clutches its face under a swirling orange sky.","It's by Edvard Munch."],a:["Scream"]},

{n:"The Sleeping Gypsy",y:1897,by:"Henri Rousseau",from:"France",mv:"Naïve art",at:"Museum of Modern Art, New York",
 h:["Its artist was a customs officer who taught himself to paint.","He offered it to his hometown, which turned it down."],
 m:["It hangs at the Museum of Modern Art in New York.","A mandolin and a water jug lie beside the sleeper."],
 e:["A lion sniffs a sleeping traveler in a moonlit desert.","It's by Henri Rousseau."],a:["Sleeping Gypsy"]},

{n:"The Kiss",y:1908,by:"Gustav Klimt",from:"Austria",mv:"Art Nouveau",at:"Belvedere, Vienna",w:"The Kiss (Klimt)",
 h:["The Austrian state bought it before it was even finished.","The couple kneels at the edge of a flowery meadow."],
 m:["It hangs in the Belvedere in Vienna.","It's decorated with real gold leaf."],
 e:["A couple embraces, wrapped in golden robes.","It's by Gustav Klimt."],a:["Kiss"]},

{n:"View of Toledo",y:1599,by:"El Greco",from:"Spain",mv:"Mannerism",at:"Metropolitan Museum of Art, New York",
 h:["It's one of only two landscapes its artist is known to have painted.","Its artist was born on the island of Crete."],
 m:["It hangs in the Metropolitan Museum of Art in New York.","It's one of the earliest great landscapes in Spanish art."],
 e:["A Spanish hilltop city sits under a dark, stormy sky.","It's by El Greco."]}
];

const EXTRAS = [
{n:"Napoleon Crossing the Alps",y:1801,by:"Jacques-Louis David",from:"France",mv:"Neoclassicism"},
{n:"The Birth of Venus",y:1485,by:"Sandro Botticelli",from:"Italy",mv:"Early Renaissance"},
{n:"Primavera",y:1480,by:"Sandro Botticelli",from:"Italy",mv:"Early Renaissance"},
{n:"The Creation of Adam",y:1512,by:"Michelangelo",from:"Italy",mv:"High Renaissance",a:["Sistine Chapel ceiling"]},
{n:"Sistine Madonna",y:1512,by:"Raphael",from:"Italy",mv:"High Renaissance"},
{n:"The Calling of Saint Matthew",y:1600,by:"Caravaggio",from:"Italy",mv:"Baroque"},
{n:"The Garden of Earthly Delights",y:1500,by:"Hieronymus Bosch",from:"Netherlands",mv:"Northern Renaissance"},
{n:"The Ambassadors",y:1533,by:"Hans Holbein the Younger",from:"Germany",mv:"Northern Renaissance"},
{n:"Netherlandish Proverbs",y:1559,by:"Pieter Bruegel the Elder",from:"Belgium",mv:"Northern Renaissance"},
{n:"View of Delft",y:1661,by:"Johannes Vermeer",from:"Netherlands",mv:"Dutch Golden Age"},
{n:"The Art of Painting",y:1668,by:"Johannes Vermeer",from:"Netherlands",mv:"Dutch Golden Age"},
{n:"The Anatomy Lesson of Dr. Nicolaes Tulp",y:1632,by:"Rembrandt",from:"Netherlands",mv:"Dutch Golden Age",a:["The Anatomy Lesson"]},
{n:"Self-Portrait with Two Circles",y:1665,by:"Rembrandt",from:"Netherlands",mv:"Dutch Golden Age"},
{n:"Rain, Steam and Speed",y:1844,by:"J. M. W. Turner",from:"England",mv:"Romanticism"},
{n:"The Third of May 1808",y:1814,by:"Francisco Goya",from:"Spain",mv:"Romanticism"},
{n:"Liberty Leading the People",y:1830,by:"Eugène Delacroix",from:"France",mv:"Romanticism"},
{n:"The Raft of the Medusa",y:1819,by:"Théodore Géricault",from:"France",mv:"Romanticism"},
{n:"The Oxbow",y:1836,by:"Thomas Cole",from:"United States",mv:"Hudson River School"},
{n:"Among the Sierra Nevada, California",y:1868,by:"Albert Bierstadt",from:"United States",mv:"Hudson River School"},
{n:"The Gross Clinic",y:1875,by:"Thomas Eakins",from:"United States",mv:"Realism"},
{n:"The Gulf Stream",y:1899,by:"Winslow Homer",from:"United States",mv:"Realism"},
{n:"The Angelus",y:1859,by:"Jean-François Millet",from:"France",mv:"Realism"},
{n:"Le Déjeuner sur l'herbe",y:1863,by:"Édouard Manet",from:"France",mv:"Realism",a:["Luncheon on the Grass"]},
{n:"A Bar at the Folies-Bergère",y:1882,by:"Édouard Manet",from:"France",mv:"Impressionism"},
{n:"Woman with a Parasol",y:1875,by:"Claude Monet",from:"France",mv:"Impressionism"},
{n:"Water Lilies",y:1906,by:"Claude Monet",from:"France",mv:"Impressionism"},
{n:"Haystacks",y:1891,by:"Claude Monet",from:"France",mv:"Impressionism"},
{n:"Bal du moulin de la Galette",y:1876,by:"Pierre-Auguste Renoir",from:"France",mv:"Impressionism",a:["Dance at Le Moulin de la Galette"]},
{n:"L'Absinthe",y:1876,by:"Edgar Degas",from:"France",mv:"Impressionism"},
{n:"The Card Players",y:1893,by:"Paul Cézanne",from:"France",mv:"Post-Impressionism"},
{n:"Mont Sainte-Victoire",y:1904,by:"Paul Cézanne",from:"France",mv:"Post-Impressionism"},
{n:"Where Do We Come From? What Are We? Where Are We Going?",y:1897,by:"Paul Gauguin",from:"France",mv:"Post-Impressionism"},
{n:"Bedroom in Arles",y:1888,by:"Vincent van Gogh",from:"Netherlands",mv:"Post-Impressionism",a:["The Bedroom"]},
{n:"Irises",y:1889,by:"Vincent van Gogh",from:"Netherlands",mv:"Post-Impressionism"},
{n:"Wheatfield with Crows",y:1890,by:"Vincent van Gogh",from:"Netherlands",mv:"Post-Impressionism"},
{n:"The Night Café",y:1888,by:"Vincent van Gogh",from:"Netherlands",mv:"Post-Impressionism"},
{n:"The Potato Eaters",y:1885,by:"Vincent van Gogh",from:"Netherlands",mv:"Realism"},
{n:"Flaming June",y:1895,by:"Frederic Leighton",from:"England",mv:"Academic art"},
{n:"The Hireling Shepherd",y:1851,by:"William Holman Hunt",from:"England",mv:"Pre-Raphaelite"},
{n:"The Dance",y:1910,by:"Henri Matisse",from:"France",mv:"Fauvism"},
{n:"Les Demoiselles d'Avignon",y:1907,by:"Pablo Picasso",from:"Spain",mv:"Cubism"},
{n:"Guernica",y:1937,by:"Pablo Picasso",from:"Spain",mv:"Cubism"},
{n:"The Persistence of Memory",y:1931,by:"Salvador Dalí",from:"Spain",mv:"Surrealism",a:["Melting clocks"]},
{n:"The Son of Man",y:1964,by:"René Magritte",from:"Belgium",mv:"Surrealism"},
{n:"The Two Fridas",y:1939,by:"Frida Kahlo",from:"Mexico",mv:"Surrealism"},
{n:"Black Square",y:1915,by:"Kazimir Malevich",from:"Russia",mv:"Suprematism"},
{n:"Composition VIII",y:1923,by:"Wassily Kandinsky",from:"Russia",mv:"Abstract art"},
{n:"Composition with Red, Blue and Yellow",y:1930,by:"Piet Mondrian",from:"Netherlands",mv:"De Stijl"},
{n:"American Gothic",y:1930,by:"Grant Wood",from:"United States",mv:"Regionalism"},
{n:"Nighthawks",y:1942,by:"Edward Hopper",from:"United States",mv:"Realism"},
{n:"Christina's World",y:1948,by:"Andrew Wyeth",from:"United States",mv:"Realism"},
{n:"Autumn Rhythm",y:1950,by:"Jackson Pollock",from:"United States",mv:"Abstract Expressionism"},
{n:"Campbell's Soup Cans",y:1962,by:"Andy Warhol",from:"United States",mv:"Pop art"},
{n:"Madame X",y:1884,by:"John Singer Sargent",from:"United States",mv:"Realism"}
];
