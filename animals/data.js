/* Fact Trail: Animals data
   ----------------------------------------------------------------------------
   ANIMALS = the possible daily answers. Each one needs:
     n    common name (what players type)
     sci  scientific name (genus species [subspecies])
     s    IUCN Red List status: CR (Critically Endangered), EN (Endangered),
          VU (Vulnerable)
     cl / or / fa / ge   class, order, family, genus, written the way players
          will read them. Two animals that share a word-for-word value share
          that branch of the family tree, so keep spellings identical.
     r    regions it lives in (any of: Africa, Asia, Europe, North America,
          South America, Oceania, Arctic, Antarctica, Oceans)
     h/m/e  2 hard, 2 medium and 2 easy clues (you can add a 3rd to any of
          them; the game picks 2 of each at random)
     t    one line on what threatens it, shown after the round
     a    other names players might type (optional)

   EXTRAS = animals players can GUESS that are never the answer. They only need
   name, scientific name, taxonomy and regions. Adding more makes the
   warmer/colder feedback more useful.

   Statuses checked against the IUCN Red List as of December 2026. Statuses
   change, so recheck them every so often at https://www.iucnredlist.org
*/

const ANIMALS = [
{n:"Amur leopard",sci:"Panthera pardus orientalis",s:"CR",cl:"Mammals",or:"Carnivores",fa:"Cat family",ge:"Panthera",r:["Asia"],
 h:["In winter its coat can grow several centimeters long, much thicker than its relatives' in warm places.","It lives farther north than almost any other member of its species, in forests where winters fall far below freezing."],
 m:["Only around a hundred or so are thought to be left in the wild.","Its last stronghold straddles the border between Russia and China."],
 e:["It's a rare spotted big cat, a northern cousin of the ones that drag prey up African trees.","It's a leopard from the Russian Far East."],
 t:"Poaching, logging and forest fires, and a population so small it's at risk from inbreeding.",a:["Far Eastern leopard"]},

{n:"Snow leopard",sci:"Panthera uncia",s:"VU",cl:"Mammals",or:"Carnivores",fa:"Cat family",ge:"Panthera",r:["Asia"],
 h:["Although it's a big cat, it can't roar.","It wraps its long, thick tail around its face like a scarf while it sleeps."],
 m:["It lives at high altitude across about a dozen countries, including on the Tibetan Plateau.","Its huge furry paws work like snowshoes."],
 e:["It's a pale gray spotted big cat of the Himalayas.","It's nicknamed the 'ghost of the mountains' and is named after snow."],
 t:"Poaching, retaliation killings by herders, and climate change in its mountain habitat."},

{n:"Tiger",sci:"Panthera tigris",s:"EN",cl:"Mammals",or:"Carnivores",fa:"Cat family",ge:"Panthera",r:["Asia"],
 h:["Its skin is striped too, not just its fur.","Unlike most cats, it enjoys swimming and often cools off in water."],
 m:["It's the largest wild cat species.","Bengal and Siberian are two of its best-known populations."],
 e:["It's an orange big cat with black stripes.","It's the national animal of India."],
 t:"Poaching for its body parts and loss of forest, though wild numbers have been rising again thanks to protection.",a:["Bengal tiger","Siberian tiger","Amur tiger","Sumatran tiger"]},

{n:"Giant panda",sci:"Ailuropoda melanoleuca",s:"VU",cl:"Mammals",or:"Carnivores",fa:"Bear family",ge:"Ailuropoda",r:["Asia"],
 h:["It has a 'false thumb', an enlarged wrist bone it uses to grip stalks.","It's classified as a carnivore, yet almost all of its diet is plants."],
 m:["A newborn weighs only around 1/900th of its mother.","It spends roughly half of each day eating."],
 e:["It lives in the mountain forests of central China and eats bamboo.","It's a black-and-white bear."],
 t:"Habitat loss and fragmentation. Forest protection improved its status from Endangered to Vulnerable in 2016.",a:["Panda"]},

{n:"Red panda",sci:"Ailurus fulgens",s:"EN",cl:"Mammals",or:"Carnivores",fa:"Red panda family",ge:"Ailurus",r:["Asia"],
 h:["Scientists described it decades before the more famous animal that shares its name.","It's the only living member of its whole family."],
 m:["It has a 'false thumb' for gripping bamboo, just like a much bigger animal that shares part of its name.","It lives in the eastern Himalayas and spends most of its life in trees."],
 e:["It's a rusty-red, raccoon-sized animal with a ringed tail.","Its name is a color plus the word 'panda'."],
 t:"Habitat loss and poaching, including capture for the pet trade."},

{n:"Polar bear",sci:"Ursus maritimus",s:"VU",cl:"Mammals",or:"Carnivores",fa:"Bear family",ge:"Ursus",r:["Arctic"],
 h:["Under its fur, its skin is black.","Its fur isn't really white: each hair is see-through and scatters light."],
 m:["Its scientific name means 'sea bear'.","It's legally counted as a marine mammal because it depends on sea ice."],
 e:["It's the largest land carnivore.","It's a white bear of the Arctic."],
 t:"Climate change melting the sea ice it uses to hunt seals."},

{n:"Sumatran orangutan",sci:"Pongo abelii",s:"CR",cl:"Mammals",or:"Primates",fa:"Great apes",ge:"Pongo",r:["Asia"],
 h:["Adult males can grow large cheek pads called flanges.","It's been seen using sticks as tools to pry seeds out of spiky fruit."],
 m:["It's the most tree-dwelling great ape and rarely comes down to the ground.","It builds a fresh nest of branches to sleep in almost every night."],
 e:["Its name comes from Malay words meaning 'person of the forest'.","It's a red-haired great ape from an Indonesian island."],
 t:"Rainforest cleared for palm oil plantations, logging and fires.",a:["Orangutan"]},

{n:"Mountain gorilla",sci:"Gorilla beringei beringei",s:"EN",cl:"Mammals",or:"Primates",fa:"Great apes",ge:"Gorilla",r:["Africa"],
 h:["Each one has a unique noseprint that researchers use to tell them apart.","Its numbers have climbed back above 1,000, which is rare for a great ape."],
 m:["It lives only in volcanic mountains where Rwanda, Uganda and DR Congo meet.","Each group is led by an older male called a silverback."],
 e:["Dian Fossey's research on it inspired the film Gorillas in the Mist.","It's the largest living primate, living in misty mountain forests."],
 t:"Habitat loss, human diseases and conflict in the region. Intense protection moved it from Critically Endangered to Endangered in 2018.",a:["Gorilla"]},

{n:"Chimpanzee",sci:"Pan troglodytes",s:"EN",cl:"Mammals",or:"Primates",fa:"Great apes",ge:"Pan",r:["Africa"],
 h:["Some groups use stones as hammers to crack nuts, a habit passed down for thousands of years.","Some groups have been seen hunting with sharpened sticks."],
 m:["It shares about 98% of its DNA with humans.","Jane Goodall's research at Gombe in Tanzania made it famous."],
 e:["It's a great ape and one of our two closest living relatives.","Its common nickname is 'chimp'."],
 t:"Habitat loss, hunting for bushmeat and disease.",a:["Chimp"]},

{n:"Bonobo",sci:"Pan paniscus",s:"EN",cl:"Mammals",or:"Primates",fa:"Great apes",ge:"Pan",r:["Africa"],
 h:["Its groups are usually led by females.","It lives in just one country."],
 m:["It lives only south of the Congo River, which kept it apart from its closest relative.","It used to be called the 'pygmy chimpanzee'."],
 e:["It's a great ape famous for settling conflicts peacefully.","It's an ape that lives only in the Democratic Republic of the Congo."],
 t:"Hunting for bushmeat and habitat loss."},

{n:"African forest elephant",sci:"Loxodonta cyclotis",s:"CR",cl:"Mammals",or:"Elephants",fa:"Elephant family",ge:"Loxodonta",r:["Africa"],
 h:["It spreads the seeds of so many rainforest trees that it's called the 'gardener of the forest'.","Its tusks point more straight down than those of its larger relative."],
 m:["The IUCN first assessed it as its own species in 2021.","It has rounder ears than its savanna cousin."],
 e:["It's the smaller of Africa's two elephant species.","It's an elephant that lives in Central and West African rainforests."],
 t:"Ivory poaching and habitat loss.",a:["Forest elephant"]},

{n:"Asian elephant",sci:"Elephas maximus",s:"EN",cl:"Mammals",or:"Elephants",fa:"Elephant family",ge:"Elephas",r:["Asia"],
 h:["Only some males grow tusks.","The tip of its trunk has one finger-like point; its African relatives have two."],
 m:["Its ears are much smaller than its African relatives'.","People have worked alongside it for thousands of years in forests and temples."],
 e:["It's the largest land animal in Asia.","It's an elephant from India and Southeast Asia."],
 t:"Habitat loss and conflict with farmers over crops.",a:["Indian elephant"]},

{n:"Black rhinoceros",sci:"Diceros bicornis",s:"CR",cl:"Mammals",or:"Odd-toed hoofed mammals",fa:"Rhino family",ge:"Diceros",r:["Africa"],
 h:["Its pointed, hooked upper lip lets it grab leaves and twigs.","Its horn is made of keratin, the same material as your fingernails."],
 m:["Its numbers fell by more than 95% in the late 1900s.","It browses on shrubs instead of grazing on grass like its wide-lipped relative."],
 e:["It's a two-horned rhino from Africa.","It's named after a color, but it's really gray."],
 t:"Poaching for its horn.",a:["Black rhino"]},

{n:"Javan rhinoceros",sci:"Rhinoceros sondaicus",s:"CR",cl:"Mammals",or:"Odd-toed hoofed mammals",fa:"Rhino family",ge:"Rhinoceros",r:["Asia"],
 h:["The last one in Vietnam was killed by poachers in 2010.","Fewer than 100 are left, all in a single national park."],
 m:["Folds in its skin make it look like it's wearing armor plates.","Males have one small horn, and females often have just a bump."],
 e:["It's a one-horned rhino.","It lives only in Ujung Kulon National Park on the Indonesian island of Java."],
 t:"A tiny population in one place, poaching, and the risk of a volcano or tsunami.",a:["Javan rhino"]},

{n:"Vaquita",sci:"Phocoena sinus",s:"CR",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Porpoise family",ge:"Phocoena",r:["North America","Oceans"],
 h:["Dark rings around its eyes make it look like it's wearing eyeliner.","It's one of the rarest mammals on Earth, with only around ten left."],
 m:["Its name is Spanish for 'little cow'.","It's never been kept in captivity."],
 e:["It lives only in the northern Gulf of California in Mexico.","It's the world's smallest porpoise."],
 t:"Drowning in illegal gillnets set for the totoaba fish."},

{n:"Blue whale",sci:"Balaenoptera musculus",s:"EN",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Rorqual family",ge:"Balaenoptera",r:["Oceans"],
 h:["Its tongue alone can weigh as much as an elephant.","Its low calls can travel hundreds of kilometers underwater."],
 m:["It can eat several tonnes of krill in a single day.","Whalers killed hundreds of thousands of them in the 1900s."],
 e:["It's the largest animal known to have ever lived.","It's a giant whale named after a color."],
 t:"Slowly recovering from whaling; ship strikes and climate change are current threats."},

{n:"North Atlantic right whale",sci:"Eubalaena glacialis",s:"CR",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Right whale family",ge:"Eubalaena",r:["Oceans","North America"],
 h:["Rough patches on its head called callosities are unique to each individual.","It has no dorsal fin on its back."],
 m:["Fewer than 400 are left.","Whalers named it because it was slow and floated when killed."],
 e:["It's a whale that migrates along the east coast of the US and Canada.","Its name says it was the 'right' whale to hunt."],
 t:"Collisions with ships and getting tangled in fishing gear.",a:["Right whale"]},

{n:"Sunda pangolin",sci:"Manis javanica",s:"CR",cl:"Mammals",or:"Pangolins",fa:"Pangolin family",ge:"Manis",r:["Asia"],
 h:["It has no teeth; swallowed grit in its stomach helps grind its food.","Its long sticky tongue is anchored deep inside its body, near its hips."],
 m:["It's often called the most trafficked mammal in the world.","Its overlapping scales are made of keratin."],
 e:["It rolls into a scaly ball when threatened.","It's a scaly anteater from Southeast Asia."],
 t:"Illegal trade in its scales and meat.",a:["Pangolin"]},

{n:"African wild dog",sci:"Lycaon pictus",s:"EN",cl:"Mammals",or:"Carnivores",fa:"Dog family",ge:"Lycaon",r:["Africa"],
 h:["A pack 'votes' on whether to go hunting by sneezing.","It has four toes on each front foot, unlike other dogs, which have five."],
 m:["It's one of Africa's most successful hunters, catching prey in most of its chases.","No two have the same blotchy coat pattern."],
 e:["It's also called the painted wolf or painted dog.","It's a big-eared, blotchy wild dog of the African savanna."],
 t:"Habitat fragmentation, conflict with farmers, and diseases caught from domestic dogs.",a:["Painted wolf","Painted dog"]},

{n:"Ethiopian wolf",sci:"Canis simensis",s:"EN",cl:"Mammals",or:"Carnivores",fa:"Dog family",ge:"Canis",r:["Africa"],
 h:["It hunts mostly giant mole rats.","It lives above about 3,000 meters, in cold mountain grasslands."],
 m:["It's often called the world's rarest canine.","Fewer than 500 adults are left."],
 e:["It's a red-coated wolf from the highlands of the Horn of Africa.","It's a wolf named after an African country."],
 t:"Habitat loss and rabies spread by domestic dogs."},

{n:"Red wolf",sci:"Canis rufus",s:"CR",cl:"Mammals",or:"Carnivores",fa:"Dog family",ge:"Canis",r:["North America"],
 h:["It was declared extinct in the wild in 1980, then released again from captive breeding.","Only a few dozen live in the wild."],
 m:["Its only wild population lives in eastern North Carolina.","It's smaller than a gray wolf but bigger than a coyote."],
 e:["It's a wolf of the southeastern United States.","It's a wolf whose name is a color."],
 t:"Interbreeding with coyotes, car strikes and illegal shooting."},

{n:"Grevy's zebra",sci:"Equus grevyi",s:"EN",cl:"Mammals",or:"Odd-toed hoofed mammals",fa:"Horse family",ge:"Equus",r:["Africa"],
 h:["It's named after a French president who was given one as a gift in the 1880s.","It can go several days without drinking."],
 m:["It's the largest wild member of the horse family.","Its stripes are narrower and closer together than other zebras'."],
 e:["It's a zebra from Kenya and Ethiopia.","It's a striped horse relative with big round ears."],
 t:"Habitat loss, competition with livestock for water and grazing, and hunting.",a:["Grevys zebra","Imperial zebra"]},

{n:"Okapi",sci:"Okapia johnstoni",s:"EN",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Giraffe family",ge:"Okapia",r:["Africa"],
 h:["Its tongue is long enough to clean its own ears.","Western scientists didn't formally describe it until 1901."],
 m:["It lives only in the rainforests of DR Congo.","Its closest living relative is the giraffe."],
 e:["It has zebra-like stripes on its legs, but it isn't a zebra.","It's sometimes called the forest giraffe."],
 t:"Habitat loss, mining and armed conflict in its range."},

{n:"Pygmy hippopotamus",sci:"Choeropsis liberiensis",s:"EN",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Hippo family",ge:"Choeropsis",r:["Africa"],
 h:["It lives alone in West African swamp forests and comes out mostly at night.","Its closest living relatives outside its own family are whales."],
 m:["A baby one named Moo Deng at a zoo in Thailand went viral in 2024.","It weighs only around a tenth as much as its famous larger relative."],
 e:["It's a small hippo.","It's a mini version of a giant African river animal."],
 t:"Logging, farming and hunting in West African forests.",a:["Pygmy hippo"]},

{n:"Saola",sci:"Pseudoryx nghetinhensis",s:"CR",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Cattle family",ge:"Pseudoryx",r:["Asia"],
 h:["Scientists didn't know it existed until 1992.","No biologist has ever reported seeing one in the wild."],
 m:["It's nicknamed the 'Asian unicorn'.","It has two long, nearly straight horns that run parallel."],
 e:["It lives in the Annamite Mountains on the border of Vietnam and Laos.","It's a rare forest relative of cattle and antelope."],
 t:"Wire snares set in its forests for other animals."},

{n:"Tasmanian devil",sci:"Sarcophilus harrisii",s:"EN",cl:"Mammals",or:"Carnivorous marsupials",fa:"Dasyurid family",ge:"Sarcophilus",r:["Oceania"],
 h:["It stores fat in its tail.","For its size, its bite is one of the strongest of any living mammal."],
 m:["A contagious face cancer has devastated its population since the 1990s.","Its spine-chilling screeches can be heard from far away at night."],
 e:["It's the largest living meat-eating marsupial.","It's a black marsupial from an Australian island that a cartoon character is based on."],
 t:"Devil facial tumor disease and being hit by cars.",a:["Tassie devil"]},

{n:"Ring-tailed lemur",sci:"Lemur catta",s:"EN",cl:"Mammals",or:"Primates",fa:"Lemur family",ge:"Lemur",r:["Africa"],
 h:["Males have 'stink fights', waving scent-soaked tails at each other.","Its groups are led by females."],
 m:["It spends more time on the ground than most of its relatives.","It sunbathes in the morning with its arms spread wide."],
 e:["It has a long black-and-white striped tail.","It lives only on the island of Madagascar."],
 t:"Forest loss and capture for the pet trade.",a:["Ring tailed lemur","Lemur"]},

{n:"Aye-aye",sci:"Daubentonia madagascariensis",s:"EN",cl:"Mammals",or:"Primates",fa:"Aye-aye family",ge:"Daubentonia",r:["Africa"],
 h:["It taps on wood and listens for hollow tunnels made by grubs.","Its front teeth never stop growing, like a rodent's."],
 m:["It uses a long, skinny middle finger to hook insects out of wood.","It's the world's largest nocturnal primate."],
 e:["It's a big-eyed, nighttime lemur from Madagascar.","Its name sounds like 'eye-eye'."],
 t:"Habitat loss, and being killed because of local superstitions.",a:["Aye aye"]},

{n:"Sea otter",sci:"Enhydra lutris",s:"EN",cl:"Mammals",or:"Carnivores",fa:"Weasel family",ge:"Enhydra",r:["North America","Asia","Oceans"],
 h:["It has the densest fur of any animal.","It keeps a favorite rock in a loose pouch of skin under its arm."],
 m:["It sometimes holds paws with others while sleeping so they don't drift apart.","It cracks open shellfish with rocks while floating on its belly."],
 e:["It floats on its back in kelp forests of the North Pacific.","It's an otter that lives in the sea."],
 t:"Oil spills, disease and, in the past, hunting for its fur."},

{n:"Kakapo",sci:"Strigops habroptila",s:"CR",cl:"Birds",or:"Parrots",fa:"New Zealand parrot family",ge:"Strigops",r:["Oceania"],
 h:["It only breeds in years when rimu trees produce lots of fruit.","It has a musty, sweet smell, which can lead predators to it."],
 m:["Every single living one has been given a name.","It can't fly, so it climbs trees and parachutes down with its wings."],
 e:["It's the world's heaviest parrot.","It's a flightless green night parrot from New Zealand."],
 t:"Introduced predators like stoats and cats. It survives on predator-free islands.",a:["Kakāpō","Night parrot"]},

{n:"California condor",sci:"Gymnogyps californianus",s:"CR",cl:"Birds",or:"New World vultures",fa:"New World vulture family",ge:"Gymnogyps",r:["North America"],
 h:["In 1987 every remaining wild one was captured, leaving just 27 in existence.","It can soar for hours without flapping."],
 m:["Its wingspan of about 3 meters is the largest of any North American land bird.","Lead poisoning from bullet fragments in carcasses is its biggest threat."],
 e:["It's a huge, bald-headed vulture of the western United States.","It's a condor named after a US state."],
 t:"Lead poisoning from ammunition left in the carcasses it eats.",a:["Condor"]},

{n:"Philippine eagle",sci:"Pithecophaga jefferyi",s:"CR",cl:"Birds",or:"Hawks & eagles",fa:"Hawk family",ge:"Pithecophaga",r:["Asia"],
 h:["Its scientific name means 'monkey-eater'.","A pair raises just one chick every two years."],
 m:["It's one of the largest eagles in the world.","It has a shaggy crest of long feathers on its head."],
 e:["It's the national bird of the Philippines.","It's an eagle named after an island country."],
 t:"Deforestation and hunting.",a:["Monkey-eating eagle"]},

{n:"African penguin",sci:"Spheniscus demersus",s:"CR",cl:"Birds",or:"Penguins",fa:"Penguin family",ge:"Spheniscus",r:["Africa"],
 h:["Its call sounds like a braying donkey.","Pink patches of skin above its eyes help it cool down."],
 m:["It's the only penguin that breeds in Africa.","Boulders Beach near Cape Town is famous for its colony."],
 e:["It's a black-and-white penguin from South Africa and Namibia.","It's a penguin named after a continent."],
 t:"Food shortages from overfishing of sardines and anchovies, plus climate change.",a:["Jackass penguin","Cape penguin"]},

{n:"Emperor penguin",sci:"Aptenodytes forsteri",s:"EN",cl:"Birds",or:"Penguins",fa:"Penguin family",ge:"Aptenodytes",r:["Antarctica"],
 h:["It can dive more than 500 meters deep.","It breeds in the middle of winter on sea ice."],
 m:["Fathers balance the egg on their feet through the dark winter without eating.","Thousands huddle together to survive brutal winter storms."],
 e:["It's the largest penguin in the world.","It's a penguin named after a royal title."],
 t:"Climate change breaking up the sea ice it raises its chicks on. It was moved to Endangered in April 2026."},

{n:"Hawksbill sea turtle",sci:"Eretmochelys imbricata",s:"CR",cl:"Reptiles",or:"Turtles",fa:"Sea turtle family",ge:"Eretmochelys",r:["Oceans"],
 h:["It eats sponges, including some that are toxic to most animals.","Divers have seen it glow red and green under blue light."],
 m:["Its patterned shell was used to make 'tortoiseshell' combs and jewelry.","It lives mostly around tropical coral reefs."],
 e:["It's a sea turtle with a pointed, bird-like beak.","It's a sea turtle named after a bird of prey."],
 t:"Trade in its shell, egg collecting and the loss of coral reefs.",a:["Hawksbill turtle","Hawksbill"]},

{n:"Komodo dragon",sci:"Varanus komodoensis",s:"EN",cl:"Reptiles",or:"Lizards & snakes",fa:"Monitor lizard family",ge:"Varanus",r:["Asia"],
 h:["Females can lay eggs that hatch without any male involved.","It has venom glands in its lower jaw."],
 m:["It can eat up to about 80% of its body weight in one meal.","It lives on only a handful of Indonesian islands."],
 e:["It's the largest living lizard.","It's named after an Indonesian island and a mythical creature."],
 t:"Rising seas and a warming climate shrinking its small island habitat."},

{n:"Gharial",sci:"Gavialis gangeticus",s:"CR",cl:"Reptiles",or:"Crocodilians",fa:"Gharial family",ge:"Gavialis",r:["Asia"],
 h:["Its name comes from a Hindi word for a round pot, after a knob on males' snouts.","Males use that knob to make buzzing sounds underwater."],
 m:["Its very long, thin snout is built for snapping up fish.","It lives in rivers of northern India and Nepal."],
 e:["It's a crocodile relative with an extremely skinny snout.","It's a fish-eating crocodilian from the Indian subcontinent."],
 t:"Dams, sand mining and fishing nets in its rivers.",a:["Gavial"]},

{n:"Axolotl",sci:"Ambystoma mexicanum",s:"CR",cl:"Amphibians",or:"Salamanders",fa:"Mole salamander family",ge:"Ambystoma",r:["North America"],
 h:["It can regrow lost limbs, parts of its heart and even parts of its brain.","It keeps its baby features, including gills, its whole life."],
 m:["In the wild it lives only in the canals of Xochimilco.","It's a popular pet but nearly gone in the wild."],
 e:["It's a smiling salamander with feathery gills.","It's a Mexican 'walking fish' that is really an amphibian."],
 t:"Pollution and city growth around Mexico City, plus invasive fish."},

{n:"Chinese giant salamander",sci:"Andrias davidianus",s:"CR",cl:"Amphibians",or:"Salamanders",fa:"Giant salamander family",ge:"Andrias",r:["Asia"],
 h:["Its calls can sound like a crying baby.","It breathes mostly through its wrinkly skin."],
 m:["It can grow almost 2 meters long.","It's been farmed in huge numbers for food."],
 e:["It's the world's largest amphibian.","It's a giant salamander from China."],
 t:"Over-harvesting for food, and farming that mixes different wild lineages.",a:["Giant salamander"]},

{n:"Golden poison frog",sci:"Phyllobates terribilis",s:"EN",cl:"Amphibians",or:"Frogs",fa:"Poison frog family",ge:"Phyllobates",r:["South America"],
 h:["Ones bred in captivity aren't poisonous, because they don't eat the right wild insects.","Its scientific name ends in 'terribilis'."],
 m:["Indigenous hunters have used its poison on blowgun darts.","It lives only in a small patch of Colombia's Pacific rainforest."],
 e:["It's a tiny, bright yellow frog.","It's often called the most poisonous frog in the world."],
 t:"Deforestation, illegal mining and the pet trade.",a:["Golden dart frog","Poison dart frog"]},

{n:"Whale shark",sci:"Rhincodon typus",s:"EN",cl:"Sharks & rays",or:"Carpet sharks",fa:"Whale shark family",ge:"Rhincodon",r:["Oceans"],
 h:["Researchers identify individuals by their spot patterns, like fingerprints.","It has thousands of tiny teeth that it doesn't use to eat."],
 m:["It filters plankton and small fish out of the water.","It's harmless to people, and swimmers often snorkel beside it."],
 e:["It's the largest fish in the world.","It's a gentle, spotted shark named after a mammal."],
 t:"Collisions with ships, fishing and accidental capture in nets."},

{n:"Great hammerhead",sci:"Sphyrna mokarran",s:"CR",cl:"Sharks & rays",or:"Ground sharks",fa:"Hammerhead family",ge:"Sphyrna",r:["Oceans"],
 h:["It pins stingrays to the sea floor with its head.","It often swims tilted on its side to save energy."],
 m:["Its wide head spreads out sensors that detect the electric signals of prey.","It's the largest member of its family."],
 e:["It's a shark whose head is shaped like a tool.","It's the biggest hammerhead shark."],
 t:"Overfishing, especially for its fins.",a:["Hammerhead","Hammerhead shark","Great hammerhead shark"]}
];

const EXTRAS = [
{n:"Lion",sci:"Panthera leo",cl:"Mammals",or:"Carnivores",fa:"Cat family",ge:"Panthera",r:["Africa","Asia"]},
{n:"Jaguar",sci:"Panthera onca",cl:"Mammals",or:"Carnivores",fa:"Cat family",ge:"Panthera",r:["South America","North America"]},
{n:"Leopard",sci:"Panthera pardus",cl:"Mammals",or:"Carnivores",fa:"Cat family",ge:"Panthera",r:["Africa","Asia"]},
{n:"Cheetah",sci:"Acinonyx jubatus",cl:"Mammals",or:"Carnivores",fa:"Cat family",ge:"Acinonyx",r:["Africa"]},
{n:"House cat",sci:"Felis catus",cl:"Mammals",or:"Carnivores",fa:"Cat family",ge:"Felis",r:["Africa","Asia","Europe","North America","South America","Oceania"],a:["Cat"]},
{n:"Gray wolf",sci:"Canis lupus",cl:"Mammals",or:"Carnivores",fa:"Dog family",ge:"Canis",r:["North America","Europe","Asia","Arctic"],a:["Wolf","Grey wolf"]},
{n:"Dog",sci:"Canis familiaris",cl:"Mammals",or:"Carnivores",fa:"Dog family",ge:"Canis",r:["Africa","Asia","Europe","North America","South America","Oceania"]},
{n:"Red fox",sci:"Vulpes vulpes",cl:"Mammals",or:"Carnivores",fa:"Dog family",ge:"Vulpes",r:["North America","Europe","Asia","Africa"],a:["Fox"]},
{n:"Brown bear",sci:"Ursus arctos",cl:"Mammals",or:"Carnivores",fa:"Bear family",ge:"Ursus",r:["North America","Europe","Asia"],a:["Grizzly bear","Grizzly"]},
{n:"American black bear",sci:"Ursus americanus",cl:"Mammals",or:"Carnivores",fa:"Bear family",ge:"Ursus",r:["North America"],a:["Black bear"]},
{n:"Raccoon",sci:"Procyon lotor",cl:"Mammals",or:"Carnivores",fa:"Raccoon family",ge:"Procyon",r:["North America"]},
{n:"River otter",sci:"Lontra canadensis",cl:"Mammals",or:"Carnivores",fa:"Weasel family",ge:"Lontra",r:["North America"],a:["Otter"]},
{n:"Harbor seal",sci:"Phoca vitulina",cl:"Mammals",or:"Carnivores",fa:"Earless seal family",ge:"Phoca",r:["Oceans","North America","Europe"],a:["Seal"]},
{n:"Human",sci:"Homo sapiens",cl:"Mammals",or:"Primates",fa:"Great apes",ge:"Homo",r:["Africa","Asia","Europe","North America","South America","Oceania"]},
{n:"Western gorilla",sci:"Gorilla gorilla",cl:"Mammals",or:"Primates",fa:"Great apes",ge:"Gorilla",r:["Africa"]},
{n:"Bornean orangutan",sci:"Pongo pygmaeus",cl:"Mammals",or:"Primates",fa:"Great apes",ge:"Pongo",r:["Asia"]},
{n:"Gibbon",sci:"Hylobates lar",cl:"Mammals",or:"Primates",fa:"Gibbon family",ge:"Hylobates",r:["Asia"]},
{n:"Baboon",sci:"Papio anubis",cl:"Mammals",or:"Primates",fa:"Old World monkey family",ge:"Papio",r:["Africa"]},
{n:"African savanna elephant",sci:"Loxodonta africana",cl:"Mammals",or:"Elephants",fa:"Elephant family",ge:"Loxodonta",r:["Africa"],a:["African elephant","Elephant","Savanna elephant"]},
{n:"White rhinoceros",sci:"Ceratotherium simum",cl:"Mammals",or:"Odd-toed hoofed mammals",fa:"Rhino family",ge:"Ceratotherium",r:["Africa"],a:["White rhino","Rhino"]},
{n:"Horse",sci:"Equus caballus",cl:"Mammals",or:"Odd-toed hoofed mammals",fa:"Horse family",ge:"Equus",r:["Africa","Asia","Europe","North America","South America","Oceania"]},
{n:"Plains zebra",sci:"Equus quagga",cl:"Mammals",or:"Odd-toed hoofed mammals",fa:"Horse family",ge:"Equus",r:["Africa"],a:["Zebra"]},
{n:"Tapir",sci:"Tapirus terrestris",cl:"Mammals",or:"Odd-toed hoofed mammals",fa:"Tapir family",ge:"Tapirus",r:["South America"]},
{n:"Hippopotamus",sci:"Hippopotamus amphibius",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Hippo family",ge:"Hippopotamus",r:["Africa"],a:["Hippo"]},
{n:"Giraffe",sci:"Giraffa camelopardalis",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Giraffe family",ge:"Giraffa",r:["Africa"]},
{n:"Cow",sci:"Bos taurus",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Cattle family",ge:"Bos",r:["Africa","Asia","Europe","North America","South America","Oceania"]},
{n:"American bison",sci:"Bison bison",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Cattle family",ge:"Bison",r:["North America"],a:["Bison","Buffalo"]},
{n:"Bottlenose dolphin",sci:"Tursiops truncatus",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Dolphin family",ge:"Tursiops",r:["Oceans"],a:["Dolphin"]},
{n:"Orca",sci:"Orcinus orca",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Dolphin family",ge:"Orcinus",r:["Oceans","Arctic","Antarctica"],a:["Killer whale"]},
{n:"Humpback whale",sci:"Megaptera novaeangliae",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Rorqual family",ge:"Megaptera",r:["Oceans"],a:["Humpback"]},
{n:"Harbor porpoise",sci:"Phocoena phocoena",cl:"Mammals",or:"Even-toed hoofed mammals & whales",fa:"Porpoise family",ge:"Phocoena",r:["Oceans","Europe","North America"],a:["Porpoise"]},
{n:"Red kangaroo",sci:"Osphranter rufus",cl:"Mammals",or:"Kangaroos & relatives",fa:"Kangaroo family",ge:"Osphranter",r:["Oceania"],a:["Kangaroo"]},
{n:"Koala",sci:"Phascolarctos cinereus",cl:"Mammals",or:"Kangaroos & relatives",fa:"Koala family",ge:"Phascolarctos",r:["Oceania"]},
{n:"Quoll",sci:"Dasyurus viverrinus",cl:"Mammals",or:"Carnivorous marsupials",fa:"Dasyurid family",ge:"Dasyurus",r:["Oceania"]},
{n:"Giant anteater",sci:"Myrmecophaga tridactyla",cl:"Mammals",or:"Anteaters & sloths",fa:"Anteater family",ge:"Myrmecophaga",r:["South America"],a:["Anteater"]},
{n:"Bald eagle",sci:"Haliaeetus leucocephalus",cl:"Birds",or:"Hawks & eagles",fa:"Hawk family",ge:"Haliaeetus",r:["North America"]},
{n:"Golden eagle",sci:"Aquila chrysaetos",cl:"Birds",or:"Hawks & eagles",fa:"Hawk family",ge:"Aquila",r:["North America","Europe","Asia","Africa"],a:["Eagle"]},
{n:"Turkey vulture",sci:"Cathartes aura",cl:"Birds",or:"New World vultures",fa:"New World vulture family",ge:"Cathartes",r:["North America","South America"],a:["Vulture","Buzzard"]},
{n:"Andean condor",sci:"Vultur gryphus",cl:"Birds",or:"New World vultures",fa:"New World vulture family",ge:"Vultur",r:["South America"]},
{n:"Macaw",sci:"Ara macao",cl:"Birds",or:"Parrots",fa:"True parrot family",ge:"Ara",r:["South America","North America"],a:["Scarlet macaw","Parrot"]},
{n:"Kea",sci:"Nestor notabilis",cl:"Birds",or:"Parrots",fa:"New Zealand parrot family",ge:"Nestor",r:["Oceania"]},
{n:"King penguin",sci:"Aptenodytes patagonicus",cl:"Birds",or:"Penguins",fa:"Penguin family",ge:"Aptenodytes",r:["Antarctica","Oceans"]},
{n:"Humboldt penguin",sci:"Spheniscus humboldti",cl:"Birds",or:"Penguins",fa:"Penguin family",ge:"Spheniscus",r:["South America"],a:["Penguin"]},
{n:"Ostrich",sci:"Struthio camelus",cl:"Birds",or:"Ostriches",fa:"Ostrich family",ge:"Struthio",r:["Africa"]},
{n:"Chicken",sci:"Gallus gallus",cl:"Birds",or:"Landfowl",fa:"Pheasant family",ge:"Gallus",r:["Asia","Africa","Europe","North America","South America","Oceania"]},
{n:"Green sea turtle",sci:"Chelonia mydas",cl:"Reptiles",or:"Turtles",fa:"Sea turtle family",ge:"Chelonia",r:["Oceans"],a:["Sea turtle"]},
{n:"Galápagos tortoise",sci:"Chelonoidis niger",cl:"Reptiles",or:"Turtles",fa:"Tortoise family",ge:"Chelonoidis",r:["South America"],a:["Giant tortoise","Tortoise","Galapagos tortoise"]},
{n:"Nile monitor",sci:"Varanus niloticus",cl:"Reptiles",or:"Lizards & snakes",fa:"Monitor lizard family",ge:"Varanus",r:["Africa"],a:["Monitor lizard"]},
{n:"Green iguana",sci:"Iguana iguana",cl:"Reptiles",or:"Lizards & snakes",fa:"Iguana family",ge:"Iguana",r:["South America","North America"],a:["Iguana"]},
{n:"King cobra",sci:"Ophiophagus hannah",cl:"Reptiles",or:"Lizards & snakes",fa:"Cobra family",ge:"Ophiophagus",r:["Asia"],a:["Cobra","Snake"]},
{n:"Saltwater crocodile",sci:"Crocodylus porosus",cl:"Reptiles",or:"Crocodilians",fa:"Crocodile family",ge:"Crocodylus",r:["Asia","Oceania"],a:["Crocodile"]},
{n:"American alligator",sci:"Alligator mississippiensis",cl:"Reptiles",or:"Crocodilians",fa:"Alligator family",ge:"Alligator",r:["North America"],a:["Alligator"]},
{n:"Tiger salamander",sci:"Ambystoma tigrinum",cl:"Amphibians",or:"Salamanders",fa:"Mole salamander family",ge:"Ambystoma",r:["North America"],a:["Salamander"]},
{n:"Hellbender",sci:"Cryptobranchus alleganiensis",cl:"Amphibians",or:"Salamanders",fa:"Giant salamander family",ge:"Cryptobranchus",r:["North America"]},
{n:"Bullfrog",sci:"Lithobates catesbeianus",cl:"Amphibians",or:"Frogs",fa:"True frog family",ge:"Lithobates",r:["North America"],a:["Frog"]},
{n:"Blue poison dart frog",sci:"Dendrobates tinctorius",cl:"Amphibians",or:"Frogs",fa:"Poison frog family",ge:"Dendrobates",r:["South America"]},
{n:"Great white shark",sci:"Carcharodon carcharias",cl:"Sharks & rays",or:"Mackerel sharks",fa:"Mackerel shark family",ge:"Carcharodon",r:["Oceans"],a:["Great white","White shark","Shark"]},
{n:"Tiger shark",sci:"Galeocerdo cuvier",cl:"Sharks & rays",or:"Ground sharks",fa:"Tiger shark family",ge:"Galeocerdo",r:["Oceans"]},
{n:"Nurse shark",sci:"Ginglymostoma cirratum",cl:"Sharks & rays",or:"Carpet sharks",fa:"Nurse shark family",ge:"Ginglymostoma",r:["Oceans"]},
{n:"Manta ray",sci:"Mobula birostris",cl:"Sharks & rays",or:"Stingrays & relatives",fa:"Eagle ray family",ge:"Mobula",r:["Oceans"],a:["Manta","Ray","Stingray"]},
{n:"Clownfish",sci:"Amphiprion ocellaris",cl:"Bony fish",or:"Perch-like fish",fa:"Damselfish family",ge:"Amphiprion",r:["Oceans"],a:["Fish"]},
{n:"Atlantic salmon",sci:"Salmo salar",cl:"Bony fish",or:"Salmon & trout",fa:"Salmon family",ge:"Salmo",r:["Oceans","Europe","North America"],a:["Salmon"]},
{n:"Monarch butterfly",sci:"Danaus plexippus",cl:"Insects",or:"Butterflies & moths",fa:"Brushfoot butterfly family",ge:"Danaus",r:["North America"],a:["Butterfly"]},
{n:"Honey bee",sci:"Apis mellifera",cl:"Insects",or:"Bees, wasps & ants",fa:"Bee family",ge:"Apis",r:["Africa","Asia","Europe","North America","South America","Oceania"],a:["Bee"]}
];
