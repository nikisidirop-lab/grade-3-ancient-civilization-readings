/* Reading library content.
   Every passage is written to be read closely: the answers to the guiding
   questions are inside the text, not handed over in a list. */

const SITE = {
  title: "Grade 3 Ancient Civilization Readings",
  subtitle: "A reading library for young researchers",
};

const CIVILIZATIONS = [
  {
    id: "egypt",
    name: "Ancient Egypt",
    tagline: "Gift of the Nile",
    icon: "☥",
    accent: "#b3801f",
    hook: "A kingdom of sand, water, and stone that lasted longer than almost any other on Earth.",
    sections: [
      {
        id: "when",
        label: "When?",
        kicker: "Question 1",
        title: "When did ancient Egypt happen?",
        question: "Find two dates in this reading. One is a beginning and one is an ending. Why do you think Egypt lasted so long?",
        paragraphs: [
          "Egypt began roughly 5,100 years ago, about 3100 BCE, when two lands were joined under a single ruler. Before that, people had already lived along the river for thousands of years, farming and building towns. The joining of Upper Egypt and Lower Egypt is the moment historians usually call the start of the Egyptian kingdom.",
          "It did not vanish in a hurry. For almost 3,000 years, Egypt was ruled by about thirty families called dynasties. Some dynasties were strong. Some were weak. Sometimes foreign kings took over. Through all of it, the same writing, the same gods, and the same river shaped daily life.",
          "The kingdom ended in 30 BCE, when Egypt became a province of Rome. Watch the numbers carefully: BCE counts backwards, like a countdown to zero. So 3100 BCE is older than 30 BCE, and the whole story fits inside that countdown."
        ],
        vocab: [
          ["BCE / CE", "BCE means Before the Common Era; CE means Common Era and counts forward."],
          ["dynasty", "a family that rules a country one after another."],
          ["province", "a region that is ruled by a bigger country."]
        ],
        think: [
          "If a dynasty ruled for 200 years, how many generations of children grew up under it?",
          "Why might a civilization that lasts 3,000 years still change a great deal?",
          "What could make a kingdom strong enough to last that long?"
        ]
      },
      {
        id: "where",
        label: "Where?",
        kicker: "Question 2",
        title: "Where did the civilization exist?",
        question: "The Greeks called Egypt 'the gift of the Nile.' Look for three clues in the reading that explain why.",
        paragraphs: [
          "Egypt was a thin green ribbon of land in the middle of a huge desert. Almost everyone lived close to one river, the Nile. On each side of the river lay dry, rocky desert where very few people could farm. Because of this, Egyptian towns were stretched out in a long line from south to north, like beads on a string.",
          "Each summer the Nile spilled over its banks. When the water pulled back, it left behind soft, dark mud called silt. Farmers could plant right away, and the soil was rich enough to feed a whole kingdom. Egyptians called their farmland the black land and the desert the red land. The black land was small, but it was everything.",
          "The river was also a road. Its water flowed north toward the sea, and the wind usually blew south. A boat could drift downstream with the current, then raise a sail and travel back up. At the top, the river spread into a fan of channels called a delta before reaching the Mediterranean Sea."
        ],
        vocab: [
          ["silt", "rich mud carried by a river and left behind after a flood."],
          ["delta", "the wide, fan-shaped mouth of a river where it meets the sea."],
          ["irrigation", "moving water to fields on purpose so crops can grow."]
        ],
        think: [
          "Why do you think nearly every Egyptian town sat on the same side of the river?",
          "What problems might a flood cause, even though it helped farmers?",
          "If you lived in the red land, what would you need from the black land?"
        ]
      },
      {
        id: "children",
        label: "Children",
        kicker: "Question 3",
        title: "What was children's life like?",
        question: "Not every Egyptian child had the same childhood. Find at least three different kinds of childhood described here.",
        paragraphs: [
          "Most Egyptian children did not go to school. Instead, they learned by watching and helping. A farmer's son walked behind the plow and learned when to plant. A potter's daughter rolled clay and learned which mud cracked in the fire. By the time children were about twelve, many were doing real work beside the adults.",
          "Some boys, however, went to a special school to become scribes. This was a big deal. Scribes wrote letters, counted grain, and kept records for the king. School was strict and long, and students practiced on broken pieces of pottery before they were trusted with expensive papyrus. A boy who could read and write could rise far above his father's job.",
          "Girls usually learned from their mothers: baking, brewing beer, weaving, and running a household. But not always. Some girls became priestesses, dancers, or musicians. Some women ran businesses and owned land. Royal children had tutors and learned to read, ride, and hunt.",
          "In their free time, Egyptian children played with wooden dolls, leather balls, and spinning tops. They played a board game called senet, and many families kept pets, especially cats."
        ],
        vocab: [
          ["scribe", "a person whose job is to read and write records."],
          ["papyrus", "a paper-like sheet made from reeds that grow by the Nile."],
          ["priestess", "a woman who serves in a temple and leads religious ceremonies."]
        ],
        think: [
          "Why would a family want their son to become a scribe?",
          "What did children learn at home that they could not learn at school?",
          "Which kind of childhood would you choose, and why?"
        ]
      },
      {
        id: "jobs",
        label: "Jobs",
        kicker: "Question 4",
        title: "What jobs did people do?",
        question: "Which job do you think Egyptians respected most? Find the clue in the last paragraph.",
        paragraphs: [
          "Most Egyptians were farmers. They planted wheat, barley, and flax, and they raised cattle and goats. Because the flood covered the fields for weeks, many farmers worked for the king during that season, building or digging instead of planting.",
          "The pyramids and temples were built by organized workers, not by enslaved people as many people once believed. Builders lived in camps, were divided into teams with names, and were paid in bread, beer, fish, and onions. Experts have found their graffiti, their bakeries, and even their medical care.",
          "Other Egyptians were priests, weavers, boatmen, bakers, brewers, jewelers, carpenters, and soldiers. There were doctors who set broken bones and treated eye problems. There were also tax collectors, because grain and goods had to be counted and stored in great warehouses.",
          "At the top of the working world sat the scribes. They kept the records that made everything else possible, and Egyptian parents dreamed of that life for their sons."
        ],
        vocab: [
          ["flax", "a plant whose fibers are used to make linen cloth."],
          ["graffiti", "writing or drawings scribbled on a surface, often in secret."],
          ["warehouse", "a large building where goods are stored."]
        ],
        think: [
          "Why would a kingdom need tax collectors AND scribes?",
          "Which jobs do you think were dangerous? Which were the safest?",
          "How do we know what builders ate, thousands of years later?"
        ]
      },
      {
        id: "leaders",
        label: "Leaders",
        kicker: "Question 5",
        title: "Who were the leaders?",
        question: "Egyptians believed their king was more than a person. Find the sentence that explains what they believed.",
        paragraphs: [
          "Egypt was ruled by a king called a pharaoh. Egyptians believed the pharaoh was a god living on Earth, and that he kept the country safe and the Nile rising. When a pharaoh died, he was thought to become a god of the dead, which is one reason kings were buried with so much treasure.",
          "A pharaoh did not rule alone. A chief minister called a vizier handled laws and building projects. Local governors ran distant provinces. Priests guarded the temples, and scribes counted everything. A whole pyramid of officials stood between the king and the farmers.",
          "Some famous rulers were Narmer, who may have been the first to unite the two lands; Hatshepsut, a woman who ruled as pharaoh; Thutmose III, a great general; Akhenaten, who tried to change Egypt's religion; Tutankhamun, a boy king; Ramses II, who built enormous temples; and Cleopatra VII, the last pharaoh."
        ],
        vocab: [
          ["pharaoh", "the title of the king of ancient Egypt."],
          ["vizier", "a high official who helped the king run the country."],
          ["governor", "a person who rules a region for a larger government."]
        ],
        think: [
          "Statues of Hatshepsut show her with a false beard. What might that tell you about how she wanted to be seen?",
          "Why might a ruler claim to be a god?",
          "What could go wrong if a young boy became king?"
        ]
      },
      {
        id: "inventions",
        label: "Inventions",
        kicker: "Question 6",
        title: "What were some important inventions?",
        question: "Which invention do you think mattered most to Egypt? Be ready to defend your choice.",
        paragraphs: [
          "One of the earliest and greatest inventions was writing. Egyptian writing used hundreds of picture-symbols called hieroglyphs. At first they carved them into stone; later they wrote with a brush on papyrus, a sheet made from river reeds. With writing, people could send messages, keep accounts, and record stories.",
          "Egyptians also invented a practical calendar. They noticed that the Nile flooded at about the same time each year and that a bright star appeared just before the flood. They built a year of twelve months and 365 days, close to the calendar we use today.",
          "Floods wiped out field boundaries every year, so Egyptians became experts at measuring land. They used knotted ropes and simple geometry to redraw farms and to plan gigantic buildings. Their engineers used ramps, levers, and rollers to move stone blocks weighing as much as a small truck.",
          "Egyptian doctors wrote down treatments for injuries and illnesses on papyrus. They used bandages, splints, and medicines made from plants. A device called a shaduf, a long pole with a bucket, let farmers lift river water into their fields."
        ],
        vocab: [
          ["hieroglyph", "a picture-symbol used in ancient Egyptian writing."],
          ["geometry", "the mathematics of shapes, lines, and angles."],
          ["shaduf", "a lever with a bucket used to lift water."]
        ],
        think: [
          "Why would farmers need mathematics every single year?",
          "What is the connection between writing and taxes?",
          "Which of these inventions is still used today in some form?"
        ]
      },
      {
        id: "ending",
        label: "The End",
        kicker: "Question 7",
        title: "How did it end?",
        question: "Egypt's ending did not happen in one day. Put the steps in order in your notebook.",
        paragraphs: [
          "Egypt's long story was not one peaceful line. Foreign peoples invaded or took control at different times: the Hyksos from the east, the Nubians from the south, and the Persians from Asia. Each time, Egypt changed and then found a way to continue.",
          "Then came the Greeks. Alexander the Great took Egypt in 332 BCE, and after his death a Greek family, the Ptolemies, ruled for nearly 300 years. The last of them was Cleopatra VII. When she and her ally Mark Antony lost a war against Rome, Egypt became a Roman province in 30 BCE.",
          "Something stranger happened afterward. As Greek and then Arabic became the everyday languages, fewer and fewer people could read hieroglyphs. The writing was forgotten. For about 1,400 years, nobody on Earth could read Egyptian writing.",
          "The answer was found in 1799, when soldiers discovered a stone carved with the same message in three scripts. The Rosetta Stone let scholars compare the languages, and in 1822 Jean-François Champollion cracked the code. Egypt's own words became readable again."
        ],
        vocab: [
          ["invade", "to enter a place with an army and take control."],
          ["decipher", "to figure out what a secret or unknown writing means."],
          ["scholar", "a person who studies a subject deeply."]
        ],
        think: [
          "Why would a written language disappear if people stop teaching it to children?",
          "How can a stone with three languages act like a key?",
          "Does a civilization 'end' when its government falls, or when its culture is forgotten? Explain."
        ]
      },
      {
        id: "facts",
        label: "3 Facts",
        kicker: "Question 8",
        title: "Three interesting facts",
        question: "These are three clues. Choose the one that surprises you most and explain why in your notebook.",
        type: "facts",
        items: [
          "The Great Pyramid at Giza was the tallest building in the world for about 3,800 years, until a cathedral in England finally passed it.",
          "The workers who built the pyramids were not slaves. They lived in a camp, worked in teams with names like 'The Drunkards of Menkaure,' and were fed bread and beer every day.",
          "Egyptians mummified animals too, not just people. Archaeologists have found millions of cat, crocodile, falcon, and even fish mummies."
        ],
        think: [
          "Which fact would you put on your first slide?",
          "Which fact would be hardest to prove without evidence?"
        ]
      }
    ]
  },

  {
    id: "greece",
    name: "Ancient Greece",
    tagline: "Many cities, one sea",
    icon: "🏛",
    accent: "#2f6f68",
    hook: "A land of separate little states that argued, competed, and invented ideas we still use today.",
    sections: [
      {
        id: "when",
        label: "When?",
        kicker: "Question 1",
        title: "When did ancient Greece happen?",
        question: "Ancient Greece was not one country with one king. What was it made of instead? Find the answer here.",
        paragraphs: [
          "Greek civilization grew up after an earlier culture faded, starting around 800 BCE. It was not a single kingdom. Greece was a collection of hundreds of city-states. A city-state was a city plus the farmland around it, and it ran its own government, made its own laws, and often fought its neighbors.",
          "The high point came in the 400s and 300s BCE, especially in Athens. This is when Greek theatre, philosophy, and democracy flourished, and when the Parthenon was built on its rocky hill.",
          "The independence of the city-states ended in 338 BCE, when King Philip of Macedon defeated them. His son, Alexander the Great, spread Greek language and culture across a huge empire. In 146 BCE, Rome conquered Greece for good. Even then, Greek ideas kept spreading, because Rome admired them so much."
        ],
        vocab: [
          ["city-state", "an independent city and the land around it."],
          ["philosophy", "the study of big questions about life, truth, and how to live."],
          ["flourish", "to grow and do very well."]
        ],
        think: [
          "What might be hard about being a city-state surrounded by rival city-states?",
          "Why do you think Greek culture spread even after Greece was conquered?",
          "Athens and Sparta were both Greek. Why were they so different?"
        ]
      },
      {
        id: "where",
        label: "Where?",
        kicker: "Question 2",
        title: "Where did the civilization exist?",
        question: "Look at the landscape. How do mountains and islands change the way people live together?",
        paragraphs: [
          "Greece sits at the edge of the Mediterranean Sea. The mainland is small and very mountainous, with thin soil and few big rivers. Because mountains cut the land into separate valleys, towns grew up apart from one another, each with its own fields and its own way of doing things.",
          "Greece also has hundreds of islands. The sea was easier to cross than the mountains, so Greeks became skilled sailors and traders. They sailed to Egypt, Italy, and the Black Sea, trading olive oil, wine, and pottery for grain, metals, and ideas.",
          "Greeks did not stay home. They founded new cities around the Mediterranean, from southern Italy to the coast of Turkey. One of these, called Byzantium, later became the great city of Constantinople.",
          "Olives, grapes, and goats did well on rocky hillsides. Wheat did not, which is why so many Greek cities depended on ships bringing grain from elsewhere."
        ],
        vocab: [
          ["Mediterranean", "the large sea between Europe, Africa, and Asia."],
          ["colony", "a new settlement started by people from another place."],
          ["trade", "buying, selling, and swapping goods."]
        ],
        think: [
          "Why might mountains make it harder to unite into one country?",
          "What would a Greek city need most from traders?",
          "How does a rocky landscape shape what people eat?"
        ]
      },
      {
        id: "children",
        label: "Children",
        kicker: "Question 3",
        title: "What was children's life like?",
        question: "Two Greek cities raised children very differently. Find both ways and compare them.",
        paragraphs: [
          "In Athens, boys went to school if their family could afford it. They learned to read, write, and do arithmetic, and they memorized long poems about heroes. They also learned music, and they exercised in a wrestling ground called a gymnasium. Girls mostly stayed home and learned weaving, cooking, and household work; only a few learned to read.",
          "Sparta was different. Spartan boys left home at about age seven to live in a military training camp called the agoge. They were taught to endure cold, hunger, and pain, and to obey without complaint. Spartan girls stayed home but trained in running, wrestling, and throwing, because Spartans wanted strong mothers.",
          "Greek babies were often given small toys: clay dolls with moving arms, wooden horses, and knucklebones, which were used like jacks. Children played games with hoops and balls. Many families had a slave who walked the children to school, a job called a paidagogos.",
          "Growing up Greek meant growing up in public. Boys competed in athletics, sang in choruses, and watched the great festivals. Childhood was short: girls might marry at fifteen, and boys became citizens at eighteen."
        ],
        vocab: [
          ["agora", "the open marketplace and gathering place in a Greek city."],
          ["citizen", "a person who legally belongs to a city and has rights there."],
          ["endure", "to keep going through something difficult."]
        ],
        think: [
          "Which city would you rather grow up in? What would you lose?",
          "Why did Sparta want strong girls as well as strong boys?",
          "What do the toys tell you about what Greek parents thought children needed?"
        ]
      },
      {
        id: "jobs",
        label: "Jobs",
        kicker: "Question 4",
        title: "What jobs did people do?",
        question: "Most Greek workers were not citizens with power. Find out who did the work and who got to vote.",
        paragraphs: [
          "Most Greeks farmed. They grew olives for oil, grapes for wine, and figs, and they kept goats and sheep. Others fished, sailed, or worked in the harbors loading ships.",
          "Cities needed potters, weavers, metalworkers, stonecutters, and carpenters. Potters painted scenes on jars that were sold all over the Mediterranean, and some of those jars are how we know what Greek daily life looked like. There were also teachers, doctors, actors, and athletes who trained for festivals.",
          "A huge amount of the work was done by enslaved people. Some were captured in wars; others were born into slavery. They cooked, cleaned, farmed, mined, taught children, and worked in workshops. They had almost no rights.",
          "Women citizens could not vote or hold office, and many stayed inside the home. So in Athens, the famous democracy belonged to only a share of the people: adult men whose parents were both Athenian. That was perhaps one in ten residents."
        ],
        vocab: [
          ["enslaved", "forced to work for someone else without freedom or pay."],
          ["workshop", "a place where goods are made by hand."],
          ["democracy", "a system where citizens vote to make decisions."]
        ],
        think: [
          "Athens is called the birthplace of democracy, but who was left out?",
          "Why might a city with so many non-citizens still be called a democracy?",
          "Which Greek job would you want? Which would be hardest?"
        ]
      },
      {
        id: "leaders",
        label: "Leaders",
        kicker: "Question 5",
        title: "Who were the leaders?",
        question: "Greece had kings, councils, and voting citizens all at the same time. Find each one.",
        paragraphs: [
          "There was no king of all Greece. Each city-state decided for itself. Sparta kept two kings at once, plus a council of elders. Athens experimented with democracy: citizens gathered to debate and vote in an assembly, and a council of 500 citizens prepared the decisions.",
          "Athens also had powerful speakers who could sway the crowd. One of them, Pericles, was elected general again and again and led Athens during its golden age. He gave a famous speech praising Athens for being open to the world.",
          "Other leaders changed history. Alexander the Great, king of Macedon, conquered an empire that stretched from Greece to India in just over ten years. Before him, his father Philip had trained a powerful army and united the Greek cities by force.",
          "Greece also produced leaders of thought rather than armies: Socrates, Plato, and Aristotle asked questions that people still argue about. Aristotle even tutored Alexander."
        ],
        vocab: [
          ["assembly", "a large meeting where people make decisions together."],
          ["council", "a smaller group chosen to make plans and decisions."],
          ["conquer", "to defeat and take control of a place."]
        ],
        think: [
          "What is the difference between a king and an elected general?",
          "Why might a city choose two kings instead of one?",
          "Who had more power in Athens: the assembly or the generals? How could you find out?"
        ]
      },
      {
        id: "inventions",
        label: "Inventions",
        kicker: "Question 6",
        title: "What were some important inventions?",
        question: "Some Greek inventions were objects. Some were ideas. Which kind do you think lasted longer?",
        paragraphs: [
          "The Greeks did not invent voting, but they pushed it further than anyone before. They also invented theatre: actors in masks performed plays for thousands of people in open-air arenas, and the audience voted on the winner.",
          "In mathematics, Greeks turned measuring into proof. Pythagoras described the rule of right triangles; Euclid wrote a book of geometry so clear that people used it for over 2,000 years. Archimedes discovered how levers and water could do heavy work, and he designed machines to defend his city.",
          "Greek doctors, led by Hippocrates, insisted that illness had natural causes, not just angry gods. They kept careful notes on patients, which is how medicine began to be a science.",
          "Greek engineers built temples with columns that lean slightly inward so they look perfectly straight, and they built a water clock that kept time with dripping water. Greek mapmakers drew the known world and argued about its shape, and one, Eratosthenes, measured the size of the Earth using shadows."
        ],
        vocab: [
          ["geometry", "the mathematics of shapes and space."],
          ["proof", "a careful chain of reasoning that shows something is true."],
          ["natural", "coming from the physical world rather than from magic or gods."]
        ],
        think: [
          "Why would someone need proof instead of just a good guess?",
          "How could a shadow help measure the whole Earth?",
          "Which modern school subject would Pythagoras enjoy most?"
        ]
      },
      {
        id: "ending",
        label: "The End",
        kicker: "Question 7",
        title: "How did it end?",
        question: "Was Greece defeated from outside, or did it weaken itself? Look for evidence of both.",
        paragraphs: [
          "The Greek city-states hurt themselves first. Athens and Sparta, the two strongest, fought a long and bitter war called the Peloponnesian War, from 431 to 404 BCE. Sparta won, but both cities were exhausted, and the smaller cities suffered too.",
          "Then the north, Macedonia, grew strong under King Philip. He defeated the Greek cities at Chaeronea in 338 BCE and forced them into an alliance under his command. His son Alexander led them to conquer Persia, but he died young, and his empire split apart.",
          "Finally, Rome moved in. Rome had been growing for centuries, and it defeated the Greek cities one by one. In 146 BCE, Roman soldiers destroyed Corinth, one of the great Greek cities, and Greece became part of the Roman world.",
          "But Greek culture did not die. Romans copied Greek statues, read Greek plays, hired Greek teachers, and worshipped Greek gods under new names. Greek cities like Alexandria in Egypt stayed centers of learning for centuries."
        ],
        vocab: [
          ["alliance", "a promise between groups to help each other."],
          ["exhausted", "completely worn out."],
          ["culture", "the way of life, ideas, art, and beliefs of a group."]
        ],
        think: [
          "Can a winner still lose in the long run? Use the reading as evidence.",
          "Why might Rome want Greek teachers?",
          "If a culture spreads after its cities fall, did it really end?"
        ]
      },
      {
        id: "facts",
        label: "3 Facts",
        kicker: "Question 8",
        title: "Three interesting facts",
        question: "Which of these would make the best slide, in your opinion? Think about what would surprise your classmates.",
        type: "facts",
        items: [
          "During the Olympic Games, wars between Greek cities were paused so athletes and fans could travel safely. The games began in 776 BCE and honored Zeus.",
          "The word 'marathon' comes from a Greek messenger said to have run about 40 kilometers to announce a victory, then collapsed. Historians doubt the story is fully true.",
          "Spartans were famous for using very few words. A Spartan king answered a long threat with just two: 'If.' That is why we call short, blunt speech 'laconic.'"
        ],
        think: [
          "Why do you think a story that may not be true became so famous?",
          "How could you check whether a story about the past is accurate?"
        ]
      }
    ]
  },

  {
    id: "rome",
    name: "Ancient Rome",
    tagline: "From village to empire",
    icon: "🏟",
    accent: "#8c3b2b",
    hook: "A small town on a river that grew into an empire around the whole Mediterranean, then split in two.",
    sections: [
      {
        id: "when",
        label: "When?",
        kicker: "Question 1",
        title: "When did ancient Rome happen?",
        question: "Rome lasted more than 1,000 years and changed its government twice. Find where each change happened.",
        paragraphs: [
          "Roman stories say the city was founded in 753 BCE by twins raised by a wolf. Historians are not sure how much of that is true, but they agree that Rome began as a small village on hills beside a river in Italy.",
          "For about 240 years, Rome was ruled by kings. Then, around 509 BCE, Romans threw out the last king and created a republic, a system where officials were chosen by citizens and a senate gave advice. The republic lasted almost 500 years.",
          "In 27 BCE, after years of civil war, Octavian took power and was given the name Augustus. Rome became an empire ruled by one man. The empire stayed strong for centuries, though it was often troubled.",
          "The western half of the empire ended in 476 CE, when a Germanic leader removed the boy emperor. The eastern half, ruled from Constantinople, lasted almost 1,000 years more, until 1453 CE."
        ],
        vocab: [
          ["republic", "a country governed by elected officials, not a king."],
          ["civil war", "a war between groups inside the same country."],
          ["emperor", "the supreme ruler of an empire."]
        ],
        think: [
          "Why might a people choose a republic after living under a king?",
          "Why do you think Rome eventually preferred one strong ruler?",
          "Can you explain why 476 CE is not the end of all things Roman?"
        ]
      },
      {
        id: "where",
        label: "Where?",
        kicker: "Question 2",
        title: "Where did the civilization exist?",
        question: "Rome started as one city. How big did its territory grow, and what helped it hold on?",
        paragraphs: [
          "Rome sits in the middle of Italy, on the Tiber River, about 25 kilometers from the sea. The river gave the town fresh water and a way to trade, and the seven hills around it made it easy to defend.",
          "Rome's armies first took over the rest of Italy, then Carthage across the sea, then Greece, Egypt, Gaul, Spain, Britain, and lands in the Middle East and North Africa. At its height, the empire ringed the entire Mediterranean Sea, which Romans proudly called 'our sea.'",
          "Holding such a huge area together took engineering. Romans built roads that ran straight for hundreds of kilometers, bridges, and forts. A messenger could ride the roads from Rome to the edge of the empire, and ships carried goods and soldiers across the sea.",
          "Rome itself grew to about one million people, the largest city in the world at the time. To feed that many people, grain ships arrived from Egypt and North Africa almost every day."
        ],
        vocab: [
          ["empire", "a group of lands ruled by one government."],
          ["province", "a conquered region governed by Rome."],
          ["engineering", "using science and math to design and build things."]
        ],
        think: [
          "Why would straight roads help an empire more than winding ones?",
          "What problems come with a city of one million people?",
          "Pick three places on a map that Rome ruled. Why were they useful?"
        ]
      },
      {
        id: "children",
        label: "Children",
        kicker: "Question 3",
        title: "What was children's life like?",
        question: "Roman childhood depended on money and on being a boy or a girl. Look for at least two differences.",
        paragraphs: [
          "A Roman baby was given a small charm called a bulla to wear around the neck, meant to protect it. On the ninth day after birth, the family held a naming ceremony. Wealthy families might hire a nurse, and some parents hired Greek tutors for their children.",
          "Boys from families who could pay went to a school called a ludus, where a teacher called a litterator taught reading, writing, and numbers. Students wrote on wax tablets with a metal pen called a stylus. Older boys might study public speaking, because a man who could argue well could win in court or in politics.",
          "Girls usually learned at home: spinning wool, weaving, cooking, and running a household. Some wealthy girls learned to read and write. Girls often married young, sometimes at fourteen, and their marriages were arranged by their families.",
          "All children answered to the oldest man in the family, the paterfamilias, who had enormous power over the household. Roman children played with hoops, marbles, dolls, and board games, and many kept pets such as birds and dogs."
        ],
        vocab: [
          ["ludus", "a Roman school for young children."],
          ["stylus", "a pointed pen used to write on wax."],
          ["paterfamilias", "the oldest man in a Roman family, with authority over it."]
        ],
        think: [
          "Why might public speaking be more useful than reading in Rome?",
          "What does the bulla tell you about what parents worried about?",
          "How would your life change if the oldest man in your family decided everything?"
        ]
      },
      {
        id: "jobs",
        label: "Jobs",
        kicker: "Question 4",
        title: "What jobs did people do?",
        question: "Romans did not only farm and fight. Find three jobs that exist in some form today.",
        paragraphs: [
          "Farming was still the most common work. Roman farms grew wheat, olives, grapes, and vegetables, and raised pigs and sheep. Many farms were worked by enslaved people taken in wars or bought in markets.",
          "Cities needed an enormous variety of workers: bakers, butchers, fish sellers, shoemakers, potters, glassblowers, jewelers, and cloth makers. There were laundries where workers cleaned clothes by stomping on them in tubs, and shops that served hot food to customers in a hurry, a bit like today's fast food.",
          "Rome also had jobs that only a huge empire could support: soldiers in the legions, road and bridge builders, aqueduct engineers, ship captains, and tax officials. Doctors, teachers, and architects were often Greeks working for Roman clients.",
          "Some of the most famous Roman workers were entertainers: chariot racers, actors, and gladiators. Gladiators were usually enslaved or condemned people, and they fought in arenas for the public's excitement."
        ],
        vocab: [
          ["legion", "a large unit of the Roman army."],
          ["aqueduct", "a channel, often on arches, that carries water to a city."],
          ["gladiator", "a fighter who battled in an arena for an audience."]
        ],
        think: [
          "Which of these jobs would you least want? Why?",
          "Why does a big city need so many different kinds of shops?",
          "Who had choices about their work, and who did not?"
        ]
      },
      {
        id: "leaders",
        label: "Leaders",
        kicker: "Question 5",
        title: "Who were the leaders?",
        question: "Rome had kings, then two consuls, then emperors. Why do you think Romans kept changing their minds?",
        paragraphs: [
          "In the republic, two consuls were elected each year to lead the government and the army. They could serve only one year, and each could block the other's decisions. That was on purpose: Romans feared one man becoming too powerful.",
          "The senate, a council of wealthy men, ran finances and foreign policy. In emergencies, Romans could appoint a dictator for six months, then expect him to step down. Julius Caesar broke that rule: he took power for life, and was murdered by senators who feared him.",
          "After Caesar, his adopted son Octavian defeated his rivals and became Augustus, the first emperor, in 27 BCE. Emperors ruled with the army behind them. Some were capable, like Trajan and Hadrian. Some were cruel or strange, like Nero.",
          "Rome also produced leaders who fought for enslaved people and for fair treatment. Spartacus, an enslaved gladiator, led a rebellion of tens of thousands. The emperor Constantine made Christianity legal and moved the capital east to a city renamed Constantinople."
        ],
        vocab: [
          ["consul", "one of two chief officials of the Roman republic."],
          ["senate", "a council of senior officials who advised and decided."],
          ["dictator", "a ruler given total power for a limited time."]
        ],
        think: [
          "Why would the rule 'each consul can block the other' prevent a takeover?",
          "What does Caesar's murder tell you about how Romans felt about kings?",
          "Was Augustus a good leader? What evidence would you need?"
        ]
      },
      {
        id: "inventions",
        label: "Inventions",
        kicker: "Question 6",
        title: "What were some important inventions?",
        question: "Which Roman invention could a modern city not live without? Find it in the readings and explain.",
        paragraphs: [
          "Roman concrete was a game changer. Mixed with volcanic ash, it could set even underwater and grew stronger over time. That let Romans build harbors, bridges, and enormous domes, like the one on the Pantheon, which still stands today.",
          "Romans perfected the arch, the vault, and the aqueduct. Aqueducts carried water for many kilometers, sometimes on tall stone arches, feeding public fountains, baths, and sewers. Rome had eleven aqueducts and a sewer system called the Cloaca Maxima that still drains part of the city.",
          "Romans also invented useful everyday things: the codex, a stack of pages bound like a modern book instead of a scroll; a daily public notice called the acta diurna, which worked like a newspaper; and a postal service with stations for fresh horses along the roads.",
          "Their calendar was reformed by Julius Caesar and later adjusted again on the advice of astronomers, giving us a year of 365 days with a leap day. Roman numerals, using letters like I, V, and X, are still used on clocks and monuments."
        ],
        vocab: [
          ["vault", "an arched ceiling made of stone or concrete."],
          ["codex", "an early form of the modern book."],
          ["aqueduct", "a channel that carries water across valleys and cities."]
        ],
        think: [
          "Why would underwater concrete be valuable to a navy?",
          "What would a city need water for, besides drinking?",
          "Which is more useful today: the arch or the book? Defend your answer."
        ]
      },
      {
        id: "ending",
        label: "The End",
        kicker: "Question 7",
        title: "How did it end?",
        question: "Historians still argue about why Rome fell. Find at least three reasons in the reading and rank them.",
        paragraphs: [
          "Rome's fall was slow and messy, and historians still argue about the causes. The empire had become too large to govern easily. Messages and armies took weeks or months to cross it, and greedy or weak emperors made things worse.",
          "Money troubles were severe. Keeping a huge army cost a fortune, taxes were heavy, and coins lost value, so prices rose. To make matters worse, the empire was split in 395 CE into a western half and an eastern half, each with its own emperor.",
          "Outside groups pushed hard at the borders: Goths, Vandals, Huns, and others. Some came as raiders, some as refugees fleeing the Huns, and some as soldiers fighting for Rome itself. In 410 CE, the Goths even sacked the city of Rome.",
          "In 476 CE, a Germanic commander removed the last western emperor, a boy named Romulus Augustulus, and sent the imperial symbols to Constantinople. The east survived as what we now call the Byzantine Empire until 1453, when Constantinople fell to the Ottomans."
        ],
        vocab: [
          ["sack", "to attack a city and steal from it."],
          ["refugee", "a person forced to leave home to be safe."],
          ["inflation", "when money buys less and prices rise."]
        ],
        think: [
          "Which cause do you think mattered most: size, money, or invasion? Why?",
          "Could Rome have survived if it had never split?",
          "Why might people still say 'Rome fell' if the eastern half lasted 1,000 more years?"
        ]
      },
      {
        id: "facts",
        label: "3 Facts",
        kicker: "Question 8",
        title: "Three interesting facts",
        question: "Choose the fact that makes you ask another question. Write that question in your notebook.",
        type: "facts",
        items: [
          "Romans cleaned their clothes using urine, which they collected in public pots on street corners. The ammonia in it really does help remove stains.",
          "The recipe for Roman concrete was lost for centuries. Modern engineers are still studying it because it lasts longer than some concrete we make today.",
          "Rome had about one million people at its height, and hundreds of public baths. Baths were places to wash, exercise, and gossip, and entrance was cheap for most citizens."
        ],
        think: [
          "Which fact would your classmates find most disgusting? Most amazing?",
          "What question would you ask an ancient Roman about daily life?"
        ]
      }
    ]
  },

  {
    id: "china",
    name: "Ancient China",
    tagline: "Rivers, dynasties, and silk",
    icon: "🐉",
    accent: "#a3362f",
    hook: "A civilization that kept reinventing itself, dynasty after dynasty, for thousands of years.",
    sections: [
      {
        id: "when",
        label: "When?",
        kicker: "Question 1",
        title: "When did ancient China happen?",
        question: "China did not 'fall' once and stay fallen. What replaced each ruling family instead?",
        paragraphs: [
          "Chinese civilization began along its rivers thousands of years ago. The first dynasty we have strong evidence for is the Shang, which ruled from about 1600 to 1046 BCE in the Yellow River valley. The Shang left writing on animal bones, and those inscriptions are the ancestors of Chinese characters.",
          "After the Shang came the Zhou, who ruled for a very long time but slowly lost power. China then split into warring states for about 250 years. In 221 BCE, the state of Qin conquered the rest and created the first unified empire under Qin Shi Huang.",
          "Then came a pattern that repeated for nearly 2,000 years: one dynasty grew strong, ruled for a few centuries, grew weak, and was replaced by another. The Han, Tang, Song, Yuan, Ming, and Qing dynasties each left their mark.",
          "The last emperor gave up the throne in 1912, when China became a republic. That is the true end of the imperial system, though Chinese civilization obviously continued."
        ],
        vocab: [
          ["dynasty", "a family that rules a country in a line."],
          ["unify", "to join separate parts into one."],
          ["empire", "a large area ruled by one government."]
        ],
        think: [
          "Why might a dynasty that lasts too long become weak?",
          "How is China's ending different from Rome's?",
          "What could a ruler do to keep his family in power longer?"
        ]
      },
      {
        id: "where",
        label: "Where?",
        kicker: "Question 2",
        title: "Where did the civilization exist?",
        question: "Find the two great rivers. Why did almost everyone live near one of them?",
        paragraphs: [
          "Ancient China grew up between two great rivers. The Yellow River in the north carried fine yellow soil, called loess, which made rich farmland but caused terrible floods. The Yangtze in the south is longer and calmer, and the south became the rice basket of China.",
          "The heart of early China was the North China Plain, where the Yellow River deposited its soil. Later, as farming spread south, the Yangtze valley became just as important. Today most Chinese people still live in the east, near the coast and the rivers.",
          "Mountains, deserts, and steppes ringed China to the west and north. The Himalayan plateau and the Gobi Desert formed natural walls, but they did not stop everything: horse-riding peoples from the steppe traded with China and sometimes raided it.",
          "The Chinese built canals to connect the rivers. The Grand Canal, finished during the Sui dynasty, eventually ran about 1,700 kilometers, linking the north and south so grain could travel by boat."
        ],
        vocab: [
          ["loess", "fine, wind-blown soil that makes rich farmland."],
          ["steppe", "a wide, dry grassland with few trees."],
          ["canal", "a human-made waterway for boats and irrigation."]
        ],
        think: [
          "Why would a river that gives rich soil also be dangerous?",
          "How might mountains and deserts protect a civilization?",
          "Why build a canal when rivers already exist?"
        ]
      },
      {
        id: "children",
        label: "Children",
        kicker: "Question 3",
        title: "What was children's life like?",
        question: "Respect for family shows up everywhere in this reading. Find three examples.",
        paragraphs: [
          "Chinese children were taught that family came first. They were expected to obey their parents, care for older relatives, and honor their ancestors. This idea is called filial piety, and it shaped almost everything about growing up.",
          "In farming families, children helped early. They carried water, watched animals, gathered fuel, and learned to plant and harvest. Girls learned spinning, weaving, and cooking; boys learned the family's trade or worked in the fields.",
          "Boys from wealthier families studied with tutors. They memorized long classics, practiced calligraphy with a brush and ink, and later might sit for government exams. Only a small number passed, but those who did could become officials.",
          "Children played with kites, tops, and shuttlecocks, and they loved stories about dragons and clever animals. In later dynasties, some girls had their feet bound, a painful practice that showed a family could afford to keep women indoors. It was finally outlawed in the 20th century."
        ],
        vocab: [
          ["filial piety", "the duty of children to respect and care for their parents."],
          ["calligraphy", "beautiful handwriting done with a brush and ink."],
          ["ancestor", "a family member who lived long before you."]
        ],
        think: [
          "How would your day change if honoring your elders came before everything?",
          "Why might a government want people to take exams for jobs?",
          "What do toys tell us about what a culture values?"
        ]
      },
      {
        id: "jobs",
        label: "Jobs",
        kicker: "Question 4",
        title: "What jobs did people do?",
        question: "Which job could lead to a life of power and comfort? Find out how a person got it.",
        paragraphs: [
          "Most Chinese people were farmers. In the north they grew millet and wheat; in the south, rice. Farmers also raised silkworms, which turned mulberry leaves into silk thread, and pigs, chickens, and ducks.",
          "Craftsmen made things that China became famous for: silk cloth, porcelain bowls fired in hot kilns, jade carvings, bronze vessels, and iron tools. Potters, weavers, carpenters, and blacksmiths worked in workshops and passed skills from parent to child.",
          "Merchants moved goods along rivers and roads, and later along the Silk Road to Central Asia. They sold silk, tea, and porcelain and brought back horses, glass, and new foods. Still, merchants were often ranked below scholars and farmers in social status.",
          "The most respected career was that of a scholar-official. A man who passed the imperial exams could serve the emperor, collect taxes, judge disputes, and manage building projects. Many boys studied for years for a chance at that life."
        ],
        vocab: [
          ["porcelain", "a hard, shiny white ceramic, like fine china."],
          ["kiln", "a special oven for baking clay or lime."],
          ["scholar-official", "an educated person who served the government."]
        ],
        think: [
          "Why might a society rank farmers above merchants?",
          "What skills did a potter need that a farmer did not?",
          "How could a poor boy become an official? What would stand in his way?"
        ]
      },
      {
        id: "leaders",
        label: "Leaders",
        kicker: "Question 5",
        title: "Who were the leaders?",
        question: "Chinese emperors claimed a special permission to rule. What was it called, and what could take it away?",
        paragraphs: [
          "China was ruled by an emperor, called the Son of Heaven. He was not thought to be a god, but he was believed to rule because of the Mandate of Heaven, a kind of permission from the gods. If he ruled badly and his people suffered, the mandate could be taken away.",
          "That idea was powerful. Floods, famine, and rebellion were often read as signs that an emperor had lost the mandate. When a dynasty fell, the new dynasty claimed the mandate had passed to it.",
          "The first emperor of a united China, Qin Shi Huang, standardized writing, money, and measurements, and connected walls into what became the Great Wall. He was harsh, and his dynasty lasted only a few years after his death.",
          "Other famous rulers include Emperor Wu of Han, who expanded the empire and opened trade routes; Empress Wu Zetian, the only woman to rule China as emperor; Kublai Khan, a Mongol who founded the Yuan dynasty; and the Kangxi Emperor of the Qing."
        ],
        vocab: [
          ["mandate", "official permission or authority to rule."],
          ["standardize", "to make everything follow the same rules and sizes."],
          ["rebellion", "an organized attempt to overthrow a government."]
        ],
        think: [
          "Why would 'the gods took away his permission' be a useful explanation for rebels?",
          "Why might an emperor want everyone to use the same money and measurements?",
          "Was Qin Shi Huang a great leader or a cruel one? What evidence supports each view?"
        ]
      },
      {
        id: "inventions",
        label: "Inventions",
        kicker: "Question 6",
        title: "What were some important inventions?",
        question: "China invented four things that changed the whole world. Find them, then add one more of your own.",
        paragraphs: [
          "China gave the world paper, printing, gunpowder, and the compass. Paper was improved around 105 CE by Cai Lun, who used tree bark, rags, and fishing nets. Before that, people wrote on bamboo strips or silk, which were heavy or expensive.",
          "Woodblock printing let people copy books and pictures quickly. Gunpowder, discovered by accident while alchemists searched for a medicine that would let people live forever, was first used in fireworks and then in weapons. The magnetic compass helped sailors find direction even when the sky was cloudy.",
          "China also invented silk, a cloth so valuable that it was traded like money. For centuries, only Chinese people knew how to make it, and revealing the secret was punished. Porcelain, paper money, the wheelbarrow, the umbrella, matches, and the game of chess also came from China.",
          "Chinese astronomers recorded eclipses and supernovas, and Chinese doctors developed acupuncture, using thin needles at specific points on the body. A machine called a seismograph, shaped like a bowl with dragons and balls, could show the direction of an earthquake."
        ],
        vocab: [
          ["alchemist", "a person who tried to turn ordinary materials into gold or medicine."],
          ["woodblock printing", "carving a page into wood, inking it, and pressing paper on it."],
          ["acupuncture", "treating illness by inserting thin needles into the skin."]
        ],
        think: [
          "Why would paper be more useful than silk for writing?",
          "How could a compass change the way people explore?",
          "Which of these inventions would be hardest to live without today?"
        ]
      },
      {
        id: "ending",
        label: "The End",
        kicker: "Question 7",
        title: "How did it end?",
        question: "China's civilization did not end in one big fall. Explain what happened instead.",
        paragraphs: [
          "China's imperial system did not collapse once and stay collapsed. Instead, dynasties rose and fell in a cycle for nearly 2,000 years. A strong ruler would unite the country, then later rulers would weaken, taxes would rise, floods or famines would strike, and rebels would claim the mandate had moved.",
          "Outside conquest also shaped China. The Mongols, led by Genghis Khan and later Kublai Khan, conquered China in the 1200s and founded the Yuan dynasty. The Manchus took over in 1644 and founded the Qing dynasty, which lasted until the 20th century.",
          "In the 1800s, China faced new pressure from European powers, who wanted trade and territory. Wars, unequal treaties, and internal rebellions weakened the Qing government. In 1911, revolution broke out, and in 1912 the last emperor, a child named Puyi, gave up the throne.",
          "So Chinese civilization did not vanish. It changed its government and kept going, which is one reason it is one of the oldest continuous civilizations on Earth."
        ],
        vocab: [
          ["treaty", "a formal agreement between countries."],
          ["revolution", "a sudden, major change in government."],
          ["continuous", "going on without stopping."]
        ],
        think: [
          "Why might a cycle of dynasties repeat for so long?",
          "What is the difference between a civilization ending and a government ending?",
          "Which is stronger: a wall, or an idea like the mandate of heaven?"
        ]
      },
      {
        id: "facts",
        label: "3 Facts",
        kicker: "Question 8",
        title: "Three interesting facts",
        question: "Pick one fact and imagine how a person living then would explain it to a friend.",
        type: "facts",
        items: [
          "The Great Wall is not one wall. It is many walls, built by different dynasties over more than 2,000 years, and much of what visitors see today was rebuilt in the 1400s.",
          "China used paper money centuries before Europe did, starting in the Song dynasty. The paper notes were stamped with warnings and could be exchanged for metal coins.",
          "The Terracotta Army buried with Qin Shi Huang contains about 8,000 soldiers, each with a different face, plus horses and chariots. Farmers digging a well found it by accident in 1974."
        ],
        think: [
          "Why might an emperor want an army of clay instead of real soldiers?",
          "What could a wall keep out, and what could it never keep out?"
        ]
      }
    ]
  },

  {
    id: "maya",
    name: "The Maya",
    tagline: "Cities in the rainforest",
    icon: "🌽",
    accent: "#3f6b46",
    hook: "A civilization of rainforest city-states whose astronomers measured the sky, and whose descendants still live in Mexico and Central America.",
    sections: [
      {
        id: "when",
        label: "When?",
        kicker: "Question 1",
        title: "When did the Maya live?",
        question: "Maya history has a beginning, a high point, and a strange ending. Find all three dates.",
        paragraphs: [
          "The Maya did not appear all at once. People in the region we call Mesoamerica began farming maize and building villages around 2000 BCE. Over many centuries their descendants developed the cities, writing, and calendars we call Maya civilization.",
          "The best-known period, called the Classic period, ran from about 250 to 900 CE. During those centuries kings raised stone pyramids, scribes painted books, and cities such as Tikal and Calakmul fought for power. This is the era most people picture when they hear the word Maya.",
          "Then something changed. In the 800s and 900s CE, the great southern cities stopped being built and were slowly left behind. Maya people did not disappear, though. Kingdoms in the north stayed powerful for centuries more, and Maya communities were still living in the region when Spanish ships arrived in the 1500s."
        ],
        vocab: [
          ["Mesoamerica", "the region from central Mexico through Central America."],
          ["Classic period", "the centuries when Maya cities were at their height."],
          ["CE", "Common Era. Dates with CE count forward, like years on a calendar."]
        ],
        think: [
          "Which period would you most want to visit, and why?",
          "The southern cities were abandoned, but the Maya did not end. What does that tell you about how historians use the word 'end'?"
        ]
      },
      {
        id: "where",
        label: "Where?",
        kicker: "Question 2",
        title: "Where did the Maya live?",
        question: "Look at a map of Mesoamerica. What did the rainforest give the Maya, and what did it make hard?",
        paragraphs: [
          "The Maya lived in the lowlands of Mesoamerica, a region that today includes southern Mexico, Guatemala, Belize, Honduras, and part of El Salvador. Much of it is hot, wet rainforest.",
          "That green world was generous and difficult at the same time. Rain fell heavily in season, rivers cut through the land, and limestone lay under almost everything. But the soil was thin, the jungle grew back fast, and there were no large animals to carry loads.",
          "The Maya used what they had. They cut limestone with stone tools and built raised cities of pyramids, plazas, and ball courts. In dry areas they carved reservoirs to catch rainwater, and they farmed raised beds and hillside terraces. In the north, where rivers are few, they depended on deep natural wells called cenotes, which they treated as gateways to the underworld."
        ],
        vocab: [
          ["cenote", "a deep natural well in limestone."],
          ["reservoir", "a store of water kept for dry times."],
          ["terrace", "a flat step cut into a hillside for farming."]
        ],
        think: [
          "Why would a city in the rainforest need a reservoir?",
          "Why do you think the Maya treated cenotes as sacred?"
        ]
      },
      {
        id: "children",
        label: "Children",
        kicker: "Question 3",
        title: "What was Maya children's life like?",
        question: "Find two skills a Maya child learned before becoming an adult.",
        paragraphs: [
          "Maya children grew up close to work. As soon as they were old enough to help, they were folded into the daily jobs of the household: fetching water, gathering wood, chasing birds away from maize, and carrying messages.",
          "Boys usually learned farming, hunting, and fighting from their fathers and uncles. Girls learned to grind maize on a stone metate, pat tortillas, weave cloth on a backstrap loom, and run a house. Weaving was more than a chore; cloth showed a family's skill and standing.",
          "There was time for play too. Children played with clay figures, whistles, and marbles, and they watched the famous ball game, pok-a-tok, on stone courts. In some Maya towns a child's name was tied to the day of birth in the calendar, and a few children were sent to temples to serve as young helpers."
        ],
        vocab: [
          ["metate", "a flat stone used for grinding maize."],
          ["backstrap loom", "a simple loom held tight by the weaver's body."],
          ["pok-a-tok", "a Maya ball game played on a stone court."]
        ],
        think: [
          "Which skill would be hardest to learn? Explain.",
          "Why might weaving be a source of pride?"
        ]
      },
      {
        id: "jobs",
        label: "Jobs",
        kicker: "Question 4",
        title: "What jobs did the Maya do?",
        question: "Find three Maya jobs that needed years of training.",
        paragraphs: [
          "Most Maya were farmers. They grew maize, beans, squash, and chili peppers, and they raised turkeys and bees. Farming fed the cities, and farmers also owed labor to their king when he called for builders.",
          "Cities needed many other hands: stonecutters, plasterers, potters, weavers, carvers, and painters. Merchants carried salt, cacao, cotton, and obsidian along rivers and coastlines, sometimes for hundreds of kilometers, and they carried goods on their own backs because there were no pack animals.",
          "Some jobs demanded long study. Priests learned the calendar and led ceremonies. Astronomers tracked the sun, moon, and Venus. Scribes painted books called codices on bark paper, and they were among the few people who could read and write the hundreds of signs in Maya script."
        ],
        vocab: [
          ["codex", "a book of painted pages, made from bark paper."],
          ["obsidian", "a sharp, glass-like volcanic rock."],
          ["scribe", "a person whose job is writing and keeping records."]
        ],
        think: [
          "Why would a scribe be important to a king?",
          "Which job do you think was most respected? Defend your answer."
        ]
      },
      {
        id: "leaders",
        label: "Leaders",
        kicker: "Question 5",
        title: "Who were the Maya leaders?",
        question: "The Maya did not have one emperor. Who led them instead?",
        paragraphs: [
          "The Maya were never a single empire. They were many city-states, each with its own king, called an ajaw. Some cities were small; others, like Tikal and Calakmul, ruled wide territories and fought each other for years.",
          "A king led armies, arranged marriages with other royal families, collected tribute, and performed ceremonies that kept the gods satisfied. Kings were often shown in carvings holding a double-headed serpent bar or standing above defeated enemies.",
          "Not every ruler was a man. Several powerful cities were led by women, and one, Lady K'abel, is remembered as a fierce military commander in the west."
        ],
        vocab: [
          ["city-state", "an independent city and the land around it."],
          ["ajaw", "the Maya word for a king or lord."],
          ["tribute", "goods or labor paid to a stronger ruler."]
        ],
        think: [
          "Why might Maya cities have stayed separate instead of uniting?",
          "What could a carving tell us about a king that a written record cannot?"
        ]
      },
      {
        id: "inventions",
        label: "Inventions",
        kicker: "Question 6",
        title: "What did the Maya invent?",
        question: "Which Maya invention do we still rely on every day?",
        paragraphs: [
          "The Maya built one of the world's first complete number systems, and it included a symbol for zero. Where other systems used ten digits, the Maya used bars and dots, and they used their numbers to track time.",
          "Their calendars were astonishing. A 365-day solar year guided farming, and a separate 260-day calendar guided ceremonies. Astronomers watched the sky from temples, predicted eclipses, and measured the movements of Venus.",
          "The Maya were inventors of everyday things too. They mixed sap from a tree with juice from a vine to make rubber balls, the first people known to make rubber. They turned cacao into a bitter, spicy drink served in special cups. And they built raised fields and canals that produced more food than ordinary farms."
        ],
        vocab: [
          ["zero", "the number that means 'none,' essential in modern math."],
          ["calendar", "a system for counting days across a year."],
          ["cacao", "the plant whose seeds are used to make chocolate."]
        ],
        think: [
          "Why is a symbol for zero so important in math?",
          "How could a calendar help a farmer?"
        ]
      },
      {
        id: "ending",
        label: "The End",
        kicker: "Question 7",
        title: "How did the Maya civilization end?",
        question: "There were two endings, centuries apart. Find both.",
        paragraphs: [
          "The first ending is still a mystery. In the 800s and 900s CE, the southern Maya cities stopped building and were abandoned. Historians argue over why. Drought, crop failure, warfare, and damage to the land have all been suggested, and probably several causes acted together.",
          "The second ending came with Spanish ships in the 1500s. Spanish soldiers, priests, and settlers took over the region, and disease spread ahead of them. One by one, Maya kingdoms fell.",
          "But the Maya did not vanish. Millions of Maya people live today in Mexico and Central America. They speak Maya languages such as Yucatec and K'iche', cook traditional foods, and keep up their calendars and ceremonies. That is why historians say the cities ended, not the people."
        ],
        vocab: [
          ["drought", "a long time with almost no rain."],
          ["abandon", "to leave a place and not return."],
          ["epidemic", "a disease that spreads quickly through many people."]
        ],
        think: [
          "Which explanation for the abandoned cities seems strongest to you?",
          "Why does it matter that the Maya still exist today?"
        ]
      },
      {
        id: "facts",
        label: "3 Facts",
        kicker: "Question 8",
        title: "Three interesting facts",
        question: "Which fact would surprise your family?",
        type: "facts",
        items: [
          "The Maya measured the length of a year as 365.242 days. Our modern measurement is 365.2422, only a tiny difference, and they did it without telescopes or computers.",
          "Cacao beans were so valuable to the Maya that they were used as money. Chocolate was drunk as a bitter, spicy foam, not as sweet hot chocolate.",
          "The Maya made rubber by mixing plant sap with juice from a vine. For centuries, people outside the Americas had no idea how to make rubber at all."
        ],
        think: [
          "Which fact is most surprising to you, and why?",
          "What would you want to learn to read: Maya writing or the Maya calendar?"
        ]
      }
    ]
  },
  {
    id: "aztecs",
    name: "The Aztecs",
    tagline: "A city on a lake",
    icon: "🦅",
    accent: "#a4552d",
    hook: "Newcomers who built the largest city in the Americas on an island in a lake, then lost it all in less than two years.",
    sections: [
      {
        id: "when",
        label: "When?",
        kicker: "Question 1",
        title: "When did the Aztecs live?",
        question: "The Aztec Empire was short. Find the two dates that show how short it was.",
        paragraphs: [
          "The Aztecs, also called the Mexica, were newcomers to the Valley of Mexico. Their own stories say they traveled for generations before they saw the sign they had been waiting for: an eagle on a cactus. They founded their capital, Tenochtitlan, in 1325 CE on an island in a lake.",
          "For almost a hundred years they were a small, poor city that paid tribute to stronger neighbors. Then, in 1428 CE, they joined two nearby cities, defeated their overlords, and began to conquer. In less than a century they became the most powerful state in Mesoamerica.",
          "Their empire ended in 1521 CE, when Spanish soldiers and their allies captured Tenochtitlan. From founding to fall, the whole story is less than 200 years, which makes the Aztecs the shortest-lived civilization in this library."
        ],
        vocab: [
          ["tribute", "goods or labor paid to a stronger ruler."],
          ["Tenochtitlan", "the Aztec capital city, built on a lake island."],
          ["empire", "a group of lands or peoples ruled by one power."]
        ],
        think: [
          "How could a small city become an empire in only 100 years?",
          "Why do you think the Aztecs chose an island for their capital?"
        ]
      },
      {
        id: "where",
        label: "Where?",
        kicker: "Question 2",
        title: "Where did the Aztecs live?",
        question: "Their capital sat on a lake in a mountain valley. How did they make that work?",
        paragraphs: [
          "The Aztecs lived in the high valley of central Mexico, about 2,200 meters above sea level, ringed by volcanoes. The air was cool and thin, and rain came in a season rather than all year.",
          "Tenochtitlan was built on islands in Lake Texcoco, where there was almost no dry land. Engineers solved that problem with causeways, long raised roads across the water, and canals that carried canoes between buildings.",
          "Farmers made their own land. They wove rafts of mud, reeds, and plants, anchored them in the shallow lake, and planted crops on top. These floating gardens, called chinampas, were so productive that some could be harvested several times a year. The city grew to perhaps 200,000 people, larger than most European cities of the time."
        ],
        vocab: [
          ["chinampa", "a floating garden bed built on a lake."],
          ["causeway", "a raised road across water or wet ground."],
          ["canal", "a channel dug to carry water or boats."]
        ],
        think: [
          "What problems does a city built on a lake create?",
          "How did chinampas turn a weakness into a strength?"
        ]
      },
      {
        id: "children",
        label: "Children",
        kicker: "Question 3",
        title: "What was Aztec children's life like?",
        question: "Aztec children had rules at home and at school. Find three things they had to learn.",
        paragraphs: [
          "Aztec children were expected to be humble and useful. From an early age they helped at home: sweeping, carrying water, fetching wood, and looking after younger children. Elders taught by example and by correction, and punishments could be harsh.",
          "Boys went to school, and going was required, even for the sons of farmers. There were two kinds. At the telpochcalli, boys learned farming and fighting. At the calmecac, the sons of nobles and priests studied the calendar, history, and ceremonies.",
          "Girls were trained at home in cooking, spinning, weaving, and healing, and some attended schools of their own. A few girls were sent to temples to serve the gods. By their teens, most children were doing adult work, because the city always needed hands."
        ],
        vocab: [
          ["telpochcalli", "a school where Aztec boys learned farming and fighting."],
          ["calmecac", "a school for future priests and officials."],
          ["humble", "not proud; modest about oneself."]
        ],
        think: [
          "Why would the Aztecs require school for every boy?",
          "What does a school teach besides reading and math?"
        ]
      },
      {
        id: "jobs",
        label: "Jobs",
        kicker: "Question 4",
        title: "What jobs did the Aztecs do?",
        question: "Find a job in Tenochtitlan that could only exist in a big city.",
        paragraphs: [
          "Most Aztecs were farmers, growing maize, beans, squash, tomatoes, and chilies, and raising turkeys and dogs. Farmers also kept bees for honey and grew maguey plants for fiber and for a drink called pulque.",
          "In the capital, work divided into hundreds of specialties. There were goldsmiths, featherworkers who made shimmering headdresses, obsidian blade makers, potters, weavers, sandal makers, and stone carvers. There were also priests, musicians, teachers, and doctors who treated illness with plants.",
          "Trade was a job of its own. Long-distance merchants called pochteca traveled with armed guards to distant lands, carrying goods and secretly reporting what they saw. In the great market of Tlatelolco, tens of thousands of people traded daily, and judges settled disputes on the spot."
        ],
        vocab: [
          ["pochteca", "Aztec long-distance merchants."],
          ["obsidian", "a sharp, glass-like volcanic rock."],
          ["market", "a place where people buy and sell goods."]
        ],
        think: [
          "Why might a merchant need guards?",
          "Which job would you choose in Tenochtitlan? Why?"
        ]
      },
      {
        id: "leaders",
        label: "Leaders",
        kicker: "Question 5",
        title: "Who were the Aztec leaders?",
        question: "The Aztec ruler was not simply born to the job. How was he chosen?",
        paragraphs: [
          "The Aztecs had one supreme ruler, called the huey tlatoani, which means 'great speaker.' He was chosen by a council of nobles, priests, and warriors from among the royal family, so a brother or a nephew could be chosen instead of a son.",
          "The ruler led armies, judged important cases, and received tribute from conquered cities. Below him were governors, tax collectors, and local lords. Conquered cities kept their own leaders but had to pay goods and labor.",
          "The most famous ruler was Moctezuma II, who was in power when Spanish ships arrived in 1519. Earlier rulers such as Itzcoatl and Ahuitzotl had built the empire with war and careful alliances."
        ],
        vocab: [
          ["huey tlatoani", "the title of the Aztec supreme ruler."],
          ["council", "a group chosen to give advice or make decisions."],
          ["alliance", "an agreement to help each other."]
        ],
        think: [
          "Why might a council prefer a brother over a son?",
          "What could go wrong when an empire depends on conquered cities paying tribute?"
        ]
      },
      {
        id: "inventions",
        label: "Inventions",
        kicker: "Question 6",
        title: "What did the Aztecs invent?",
        question: "Which Aztec invention fed a city of 200,000 people?",
        paragraphs: [
          "The Aztecs turned a lake into farmland. Chinampas, their floating gardens, were built from layers of mud, reeds, and plants, and they could produce several harvests a year. That food fed the biggest city in the Americas.",
          "They also mastered water. Causeways crossed the lake, canals carried canoes through the city, and aqueducts brought fresh water from springs on shore. Engineers even kept the lake's salt water apart from drinking water, a difficult problem in a city surrounded by water.",
          "Aztec doctors used hundreds of plants as medicine and wrote down what they knew. Teachers recorded history, law, and poetry in painted books called codices. The city even had a zoo and aviaries where keepers cared for animals brought from distant lands."
        ],
        vocab: [
          ["aqueduct", "a channel that carries water to a city."],
          ["codex", "a painted book, folded like a screen."],
          ["chinampa", "a floating garden bed built on a lake."]
        ],
        think: [
          "Which Aztec invention required the most teamwork?",
          "Why would a zoo be a sign of a ruler's power?"
        ]
      },
      {
        id: "ending",
        label: "The End",
        kicker: "Question 7",
        title: "How did the Aztec Empire end?",
        question: "Weapons alone did not defeat the Aztecs. What else did?",
        paragraphs: [
          "Spanish ships arrived in 1519 under Hernán Cortés. The Spanish had steel swords, armor, horses, and cannon, which the Aztecs had never seen. But the Spanish were few, and the Aztecs fought fiercely.",
          "Two other forces mattered more. First, many cities that had been conquered by the Aztecs hated paying tribute, and they joined the Spanish. Second, smallpox arrived with the invaders. The disease spread through the crowded city, killing huge numbers of people, including the emperor.",
          "In 1521, after a long siege that cut off food and water, Tenochtitlan fell. The Spanish pulled down temples and built Mexico City on the ruins. Mexico today still carries Aztec names, foods, and words in its everyday language."
        ],
        vocab: [
          ["siege", "surrounding a city to force it to surrender."],
          ["smallpox", "a deadly disease that spreads from person to person."],
          ["ally", "a partner who helps in a fight."]
        ],
        think: [
          "Why would conquered cities help the Spanish?",
          "Which mattered more: weapons, disease, or allies? Explain."
        ]
      },
      {
        id: "facts",
        label: "3 Facts",
        kicker: "Question 8",
        title: "Three interesting facts",
        question: "Which fact would surprise your family?",
        type: "facts",
        items: [
          "Tenochtitlan was built on islands in a lake, with canals instead of streets in places. Spanish soldiers wrote that it looked like a dream.",
          "Cacao beans were used as money. A large tomato or a small rabbit each had a price counted in beans.",
          "Chinampas were so productive that farmers could harvest several crops a year, and some gardens in Mexico still use the same method today."
        ],
        think: [
          "Which fact is most surprising to you, and why?",
          "What can a city built on water teach us about solving problems?"
        ]
      }
    ]
  },
  {
    id: "inca",
    name: "The Inca",
    tagline: "An empire in the clouds",
    icon: "🦙",
    accent: "#8a6a1f",
    hook: "Mountain engineers who ruled the largest empire in the Americas without wheels, horses, or a written alphabet.",
    sections: [
      {
        id: "when",
        label: "When?",
        kicker: "Question 1",
        title: "When did the Inca live?",
        question: "The Inca empire was huge but short. Find its start, its height, and its end.",
        paragraphs: [
          "The Inca began as a small kingdom in the Andes Mountains around 1200 CE, with its center at Cusco. For two centuries they were one of several mountain peoples.",
          "Then, in the 1400s, a ruler named Pachacuti began to conquer. His sons and grandsons kept going. Within about a hundred years the Inca ruled the largest empire in the Americas, stretching some 4,000 kilometers from north to south and home to millions of people.",
          "It ended in 1533 CE. Spanish invaders captured the emperor Atahualpa, and the empire broke apart. A few Inca groups resisted for decades, but the great state was finished."
        ],
        vocab: [
          ["Andes", "the long mountain range along the west side of South America."],
          ["Cusco", "the Inca capital city, high in the mountains."],
          ["empire", "a group of lands or peoples ruled by one power."]
        ],
        think: [
          "How could an empire grow so fast in only 100 years?",
          "Why might mountains make a country harder to rule?"
        ]
      },
      {
        id: "where",
        label: "Where?",
        kicker: "Question 2",
        title: "Where did the Inca live?",
        question: "The Inca ruled mountains, desert, and coast at once. How did they farm all of it?",
        paragraphs: [
          "The Inca ruled the Andes, a mountain world of high passes, steep valleys, cold plateaus, and a narrow coastal desert. The empire ran about 4,000 kilometers along the western edge of South America, through what is now Peru, Bolivia, Ecuador, Chile, and Argentina.",
          "Farming in mountains is hard. Land is steep, frost comes early, and one valley may be too wet while the next is too dry. The Inca cut flat terraces into mountainsides, carried soil up in baskets, and watered crops with canals.",
          "They also used height as a tool. Different crops grow at different altitudes, so the empire built storehouses at many levels. If a harvest failed in one zone, food could be brought from another. Coastal farmers grew cotton and maize, while highland farmers grew potatoes and herded llamas."
        ],
        vocab: [
          ["terrace", "a flat step cut into a hillside for farming."],
          ["altitude", "height above sea level."],
          ["storehouse", "a building where food or goods are kept."]
        ],
        think: [
          "Why would the Inca store food in many different places?",
          "Which would be harder to farm: a mountain or a desert? Explain."
        ]
      },
      {
        id: "children",
        label: "Children",
        kicker: "Question 3",
        title: "What was Inca children's life like?",
        question: "Find one skill that the Inca respected above almost all others.",
        paragraphs: [
          "Inca children learned by doing. They spoke Quechua, the language of the empire, and they helped at home and in the fields as soon as they were able: watching animals, carrying water, and gathering fuel.",
          "Weaving was honored above almost every other skill. Girls learned to spin wool from llamas and alpacas and to weave cloth so fine that it was saved for the emperor and for offerings to the gods. A good weaver earned respect for her whole family.",
          "Every family owed labor to the empire, a system called mit'a. Boys and girls took on adult work in their teens, building roads, farming, or serving in armies. A few girls were chosen for special training in religion, cooking, and weaving, and they lived apart in special houses."
        ],
        vocab: [
          ["Quechua", "the language of the Inca, still spoken today."],
          ["mit'a", "labor that every Inca family owed to the empire."],
          ["llama", "a woolly mountain animal used for carrying loads."]
        ],
        think: [
          "Why would the empire need every family's labor?",
          "What makes a skill worth honoring?"
        ]
      },
      {
        id: "jobs",
        label: "Jobs",
        kicker: "Question 4",
        title: "What jobs did the Inca do?",
        question: "Find the Inca job that worked like a relay race.",
        paragraphs: [
          "Most Inca were farmers. They grew potatoes, maize, quinoa, and beans, and they herded llamas and alpacas for wool and for carrying loads. Farmers also worked on roads and terraces as part of their labor duty.",
          "Skilled workers built the empire. Stoneworkers fitted giant blocks together so tightly that no mortar was needed. Weavers made fine cloth, potters shaped jars, and metalworkers hammered gold and silver into objects for temples and rulers.",
          "Some jobs existed only because the empire was huge. Runners called chasquis carried messages along the roads in relays, sometimes covering hundreds of kilometers in days. Record keepers called quipucamayocs used knotted cords called quipus to count people, goods, and taxes. Engineers designed rope bridges over deep river gorges."
        ],
        vocab: [
          ["quipu", "knotted cords used by the Inca to record information."],
          ["chasqui", "a relay runner who carried messages."],
          ["mortar", "a paste used to hold stones together."]
        ],
        think: [
          "How can a person keep records without writing words?",
          "Why would a message runner be important to a ruler?"
        ]
      },
      {
        id: "leaders",
        label: "Leaders",
        kicker: "Question 5",
        title: "Who were the Inca leaders?",
        question: "The Inca emperor claimed a special connection to the gods. What was it?",
        paragraphs: [
          "The Inca emperor was called the Sapa Inca, which means 'the only Inca.' He was believed to be a descendant of Inti, the sun god, and people approached him with great respect, rarely looking at his face.",
          "The Sapa Inca ruled with the help of relatives, priests, and governors. The empire was divided into four quarters, each with an official who reported to the capital. Local lords kept their positions if they obeyed and sent labor and goods.",
          "The greatest builder was Pachacuti, who expanded the empire and ordered the mountain city of Machu Picchu. Later rulers, such as Huayna Capac, added more territory. When Huayna Capac died of disease, his sons fought a civil war that left the empire weak just as the Spanish arrived."
        ],
        vocab: [
          ["Sapa Inca", "the title of the Inca emperor."],
          ["Inti", "the Inca sun god."],
          ["civil war", "a war between groups inside the same country."]
        ],
        think: [
          "Why might a ruler claim to be related to a god?",
          "How could a civil war make an empire easier to conquer?"
        ]
      },
      {
        id: "inventions",
        label: "Inventions",
        kicker: "Question 6",
        title: "What did the Inca invent?",
        question: "Which Inca invention let an empire without writing keep track of millions of people?",
        paragraphs: [
          "The Inca built roads on a scale matched by few ancient peoples: about 40,000 kilometers of them, crossing deserts, mountains, and jungle. Stepped paths climbed steep slopes, and rope suspension bridges crossed rivers too wide to wade.",
          "They kept records without an alphabet. Quipus, knotted cords of different colors and lengths, stored numbers and possibly stories. Trained record keepers read them aloud for officials.",
          "Mountain life required food that lasted. Inca farmers froze potatoes by leaving them out in cold nights and pressing out the water during the day, making a dried food called chuño that could be stored for years. And their stone walls were fitted so precisely that a knife blade cannot slide between the blocks."
        ],
        vocab: [
          ["suspension bridge", "a bridge hung from ropes or cables."],
          ["chuño", "a freeze-dried potato that keeps for years."],
          ["quipu", "knotted cords used to record information."]
        ],
        think: [
          "Why would dried food matter so much to an empire?",
          "Which invention took the most skill? Defend your answer."
        ]
      },
      {
        id: "ending",
        label: "The End",
        kicker: "Question 7",
        title: "How did the Inca Empire end?",
        question: "A disease reached the Andes before any Spaniard did. How did that change everything?",
        paragraphs: [
          "Smallpox traveled along trade routes ahead of the Spanish. It reached the Andes and killed the Sapa Inca, Huayna Capac, and millions of others. His death started a civil war between two of his sons, Atahualpa and Huáscar.",
          "When Francisco Pizarro arrived in 1532 with a small force, he found an empire already divided and weakened. He captured Atahualpa at Cajamarca, demanded a room filled with gold and silver, and then had him killed in 1533.",
          "Resistance did not stop at once. An Inca ruler named Manco Inca fought for years, and people in remote valleys held out for decades. But the empire itself was gone, and Spanish rule replaced it."
        ],
        vocab: [
          ["smallpox", "a deadly disease that spreads from person to person."],
          ["civil war", "a war between groups inside the same country."],
          ["resistance", "fighting back against an attack or a ruler."]
        ],
        think: [
          "Could the Spanish have conquered the Inca without smallpox?",
          "Why might a captured ruler be more useful alive than dead?"
        ]
      },
      {
        id: "facts",
        label: "3 Facts",
        kicker: "Question 8",
        title: "Three interesting facts",
        question: "Which fact would surprise your family?",
        type: "facts",
        items: [
          "The Inca never developed a written alphabet, yet they ran an empire of millions of people using quipus, knotted cords that could record numbers and maybe even songs.",
          "Inca stoneworkers fit blocks so tightly that a knife blade cannot slide between them, and those walls have survived earthquakes for centuries.",
          "Inca farmers made chuño, a freeze-dried potato, by leaving potatoes out in freezing mountain nights and squeezing out the water by day. It could be stored for years."
        ],
        think: [
          "Which fact is most surprising to you, and why?",
          "What would you want to learn to read: quipus or stone carvings?"
        ]
      }
    ]
  },
  {
    id: "india",
    name: "Ancient India",
    tagline: "Rivers, cities, and ideas",
    icon: "🪷",
    accent: "#7a4a8c",
    hook: "A civilization with streets, drains, and trade, whose first cities left writing that no one can read yet.",
    sections: [
      {
        id: "when",
        label: "When?",
        kicker: "Question 1",
        title: "When did ancient India happen?",
        question: "Ancient India had several chapters, not one. Name at least three periods in order.",
        paragraphs: [
          "Ancient India is a long story with several chapters. The first is the Indus Valley civilization, which grew around 3300 BCE and built its great cities between about 2600 and 1900 BCE. Those cities, such as Harappa and Mohenjo-daro, had planned streets and plumbing.",
          "After those cities faded, a new culture grew in the Ganges plain, often called the Vedic period, from about 1500 to 500 BCE. Its poets composed long hymns that were memorized and passed down for centuries before being written.",
          "Then came great empires. In 322 BCE, Chandragupta Maurya founded the Mauryan Empire, and his grandson Ashoka ruled most of the subcontinent. Later, from about 320 to 550 CE, the Gupta Empire brought a golden age of art, mathematics, and science.",
          "India's ancient period is usually said to end with the Gupta Empire, around 550 CE, but Indian civilization did not stop. New kingdoms and empires continued for more than a thousand years after."
        ],
        vocab: [
          ["civilization", "a large society with cities, government, and culture."],
          ["Vedic", "relating to the ancient hymns called the Vedas."],
          ["empire", "lands ruled by one government."]
        ],
        think: [
          "Why might historians divide a long history into periods?",
          "What is the difference between a city fading and a civilization ending?",
          "Which period would you most want to visit?"
        ]
      },
      {
        id: "where",
        label: "Where?",
        kicker: "Question 2",
        title: "Where did the civilization exist?",
        question: "Two river systems shaped ancient India. Find both, and explain what the monsoon has to do with them.",
        paragraphs: [
          "Ancient India covered the land we now call India, Pakistan, and Bangladesh. Its first cities grew along the Indus River in the northwest, in a region that is mostly dry today. The river gave them water, mud for bricks, and a route to the sea.",
          "Later, the center of power moved east to the Ganges River plain, a wide, flat, fertile area fed by monsoon rains. The Ganges became sacred, and cities and temples grew along its banks.",
          "The monsoon shapes everything. Each summer, winds blow in from the ocean and dump heavy rain. If the monsoon comes on time, crops thrive. If it comes late or too strong, there can be drought or terrible floods.",
          "India also has a long coastline. Ports on the west coast traded with the Middle East, and ports on the east coast traded with Southeast Asia. Spices, cotton, and gems traveled by sea thousands of years ago."
        ],
        vocab: [
          ["monsoon", "a seasonal wind that brings heavy rain."],
          ["subcontinent", "a large landmass that is part of a continent."],
          ["sacred", "holy and deserving of respect."]
        ],
        think: [
          "Why would a river valley be a good place to start a city?",
          "How could a late monsoon change a whole year?",
          "What would traders want from India, and what would they bring?"
        ]
      },
      {
        id: "children",
        label: "Children",
        kicker: "Question 3",
        title: "What was children's life like?",
        question: "Find one thing children learned that was needed for survival and one thing that was needed for their culture.",
        paragraphs: [
          "In Indus Valley cities, children lived in brick houses with courtyards and drains. Archaeologists have found their toys: clay carts with wheels, whistles, small animals, and dice. Children probably helped fetch water, tend animals, and work with clay.",
          "Later, in the Vedic period, children learned the family's work and listened to long stories and hymns. Some boys went to live with a teacher to study, memorizing sacred texts by repeating them aloud. Girls received training too, and some became respected teachers and scholars.",
          "In the Mauryan and Gupta periods, education depended on your family and your caste. Brahmin boys studied with gurus; other children learned trades from their parents. In wealthy families, children learned to read, write, dance, and play instruments.",
          "Children played games with marbles, tops, and board games. They listened to the great epics, the Mahabharata and the Ramayana, which were performed aloud over many nights."
        ],
        vocab: [
          ["guru", "a respected teacher."],
          ["epic", "a long poem that tells the story of heroes."],
          ["memorize", "to learn something so well you can say it without looking."]
        ],
        think: [
          "Why might stories be recited out loud instead of read from a book?",
          "What could a toy cart with wheels teach a child?",
          "Which kind of learning would you enjoy most?"
        ]
      },
      {
        id: "jobs",
        label: "Jobs",
        kicker: "Question 4",
        title: "What jobs did people do?",
        question: "Indus Valley cities had no obvious palaces or temples. What does that tell you about who had power?",
        paragraphs: [
          "Most people farmed. Indus farmers grew wheat, barley, peas, and dates, and raised cattle, sheep, and water buffalo. Later, rice became common in the wetter east, and cotton was grown for cloth.",
          "Indus cities had skilled planners, bricklayers, and engineers. Their streets were laid out on a grid, and almost every house had a drain connected to a covered sewer under the street. Someone had to design and maintain all of that.",
          "There were also potters, bead makers, jewelers, weavers, and metalworkers. Indus beads made of carnelian and gold have been found far away in Mesopotamia, which means merchants sailed and traded over long distances.",
          "Later periods added soldiers, priests, doctors who practiced Ayurveda, astronomers, and court officials. A famous official was Chanakya, an adviser who helped Chandragupta Maurya build his empire."
        ],
        vocab: [
          ["grid", "a pattern of straight lines crossing at right angles."],
          ["sewer", "an underground pipe that carries away dirty water."],
          ["Ayurveda", "an ancient Indian system of medicine."]
        ],
        think: [
          "Who do you think planned a city with straight streets?",
          "Why would a drain system need someone in charge of it?",
          "Which job would you choose in an Indus city?"
        ]
      },
      {
        id: "leaders",
        label: "Leaders",
        kicker: "Question 5",
        title: "Who were the leaders?",
        question: "One period seems to have had no kings at all. Which one, and what evidence makes historians think so?",
        paragraphs: [
          "So far, archaeologists have not found palaces, grand royal tombs, or obvious portraits of kings in Indus Valley cities. The cities are so evenly planned that some historians think councils of leaders, or wealthy merchants, ran them instead of one ruler. Nobody knows for sure.",
          "In the Vedic period, groups were led by chiefs and kings called rajas, advised by councils and priests. Later, small kingdoms formed along the Ganges.",
          "In 322 BCE, Chandragupta Maurya overthrew a powerful kingdom and founded the Mauryan Empire. His grandson Ashoka is one of history's most famous rulers. After a brutal war, Ashoka turned to Buddhism and had his ideas carved on stone pillars and rocks across the empire.",
          "The Gupta emperors, such as Chandragupta II, ruled a golden age of art and learning. Their names and achievements are recorded on coins, inscriptions, and in the writings of visitors."
        ],
        vocab: [
          ["raja", "a king or chief in ancient India."],
          ["inscription", "writing carved into stone or metal."],
          ["Buddhism", "a religion founded in India by Siddhartha Gautama."]
        ],
        think: [
          "If a city has no palace, does that mean it had no leader? Explain your thinking.",
          "Why might Ashoka carve his ideas on rocks where everyone could see them?",
          "What counts as evidence of a king? List three kinds."
        ]
      },
      {
        id: "inventions",
        label: "Inventions",
        kicker: "Question 6",
        title: "What were some important inventions?",
        question: "Find an invention about water, one about cloth, one about numbers, and one about play.",
        paragraphs: [
          "Indus Valley engineers created one of the world's first urban sanitation systems: covered drains, bathrooms, and wells in almost every neighborhood. They also made bricks in standard sizes, so every builder used the same measurements.",
          "Indians were among the first people to grow cotton and weave it into cloth. Cotton clothes were comfortable in heat, and Indian cotton was traded across the world for thousands of years.",
          "Indian mathematicians made huge contributions. They developed the decimal system and the idea of zero as a number, and Aryabhata calculated the length of the year and argued that the Earth spins on its axis.",
          "Indians also invented the game of chess, or something very close to it, and developed Ayurveda, a system of medicine based on herbs, diet, and balance. Stepwells, deep stone staircases down to water, let people reach groundwater in dry seasons."
        ],
        vocab: [
          ["decimal", "a number system based on tens."],
          ["sanitation", "systems for clean water and waste removal."],
          ["stepwell", "a well reached by a long staircase."]
        ],
        think: [
          "Why would standard brick sizes help a whole city?",
          "How does a drain system protect people's health?",
          "Which invention do you think took the most imagination?"
        ]
      },
      {
        id: "ending",
        label: "The End",
        kicker: "Question 7",
        title: "How did it end?",
        question: "The Indus cities were abandoned, but India's civilization kept going. How can both be true?",
        paragraphs: [
          "Around 1900 BCE, the great Indus cities began to empty. Historians do not agree on why. The rivers may have shifted course, the monsoon may have weakened, and trade may have broken down. Some cities were rebuilt on a smaller scale, and people moved east toward the Ganges.",
          "The Vedic period, the Mauryan Empire, and the Gupta Empire each ended in their own way: through the rise of new kingdoms, invasions, and internal conflict. The Gupta Empire weakened under pressure from outside groups and split into smaller states.",
          "Unlike Rome, India's civilization was never replaced by a completely different culture. New rulers came and went, but the languages, religions, farming, and crafts continued. That is why historians speak of periods ending rather than of a civilization ending.",
          "One mystery remains. The Indus script, found on thousands of small seals, has never been decoded. Until someone finds a key like the Rosetta Stone, we cannot read what those city dwellers wrote."
        ],
        vocab: [
          ["shift", "to move or change direction."],
          ["decode", "to work out the meaning of a symbol system."],
          ["seal", "a small carved object pressed into clay to mark ownership."]
        ],
        think: [
          "Why is it hard to decode a language when no one speaks it?",
          "Could a river changing course really empty a city? How?",
          "Which is a bigger loss: a fallen government or a forgotten language?"
        ]
      },
      {
        id: "facts",
        label: "3 Facts",
        kicker: "Question 8",
        title: "Three interesting facts",
        question: "Which fact would make the best 'wow' moment in your presentation? Plan how you would say it aloud.",
        type: "facts",
        items: [
          "The Indus script has about 400 signs, and no one has ever decoded it. Every year, scholars try again.",
          "Mohenjo-daro had toilets, bathrooms, and covered drains more than 4,500 years ago, centuries before most European cities had anything like them.",
          "Chess began in India, where it was played on a board with pieces representing an army. It spread to Persia and then to the rest of the world."
        ],
        think: [
          "How could a game teach people about strategy?",
          "What would you need to decode a language nobody speaks?"
        ]
      }
    ]
  }
];
