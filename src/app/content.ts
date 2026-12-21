// Essential content for Borbála Nagy filmmaker portfolio website

// Films data
const staticFilmsData = [
  {
    id: "nothing-to-see-here",
    title: "NOTHING TO SEE HERE",
    type: "Fiction feature in development",
      synopsis: "When a Hitler meme roasting the school's clueless management goes viral, a newly appointed principal finds herself at a crossroads: obey the orders from above and punish the student responsible, or follow her own moral compass—putting her job at risk. Based on real events.",
      images: [
        "/images/nothing-to-see-here/main.jpg"
      ],
      // Keep the ribbon above the big title on the film page
      heroPosition: "50% 58%",
      awards: [
        {
          award: "Most Promising Fiction Feature Project",
          year: "2022",
          location: "Hungary",
          highlighted: true,
          image: "/images/awards/BDFF_logo.png"
        },
        {
          award: "Best Pitch",
          year: "2019",
          location: "Germany",
          highlighted: true,
          image: "/images/awards/WS.png"
        }
      ],
      
      // Core production info
      writtenAndDirectedBy: "Borbála Nagy",
      
      // Cast information
      mainCast: [],
      
      // Crew
      producer: "Petra Iványi (Lupa Pictures)",
      
      // Awards and recognition
      invitations: [
        "Brussels Co-Production Forum (Belgium, 2022)",
        {
          name: "Cannes Cinéfondation Residence",
          location: "France",
          year: "2021-2022",
          highlighted: true,
          image: "/images/invitations/cinef_res.png"
        },
        {
          name: "Berlin AiR Artist-in-Residence",
          location: "Israel", 
          year: "2021",
          highlighted: true,
          image: "/images/invitations/berl.png"
        },
        {
          name: "Pop Up Film Residency",
          location: "Slovakia",
          year: "2021",
          highlighted: true,
          image: "/images/invitations/POP-UP-logo-small.png"
        },
        {
          name: "CineLink Industry Days",
          festival: "Sarajevo Film Festival",
          location: "Bosnia and Herzegovina",
          year: "2020",
          highlighted: true,
          image: "/images/invitations/cinelink.png"
        },
        "Inkubátor – Debut Film Forum (Hungary, 2021)",
        "Cutting Edge Talent Camp – International Filmfestival Mannheim-Heidelberg (Germany, 2020)",
        "Jump In – Poitiers Film Festival (France, 2020)"
      ],

      // Funding information
      fundedBy: [
        "Script development funded by the National Film Institute of Hungary (NFI Inkubátor program for debut films) and BKM - the Federal Government Commissioner for Culture and Media of Germany."
      ]
    },
    {
      id: "mambo-maternica",
      title: "MAMBO MATERNICA",
      type: "Fiction feature",
      duration: "92'",
      year: "2026",
      language: "Hungarian, English, German, French",
      seoDescription: "Borbála Nagy’s debut feature follows three women in Berlin, Budapest and Paris as they make life-changing decisions about motherhood.",
      synopsis: "Somewhere in Europe, three women are having a difficult day. While navigating life-changing decisions beyond the so-called norm, they are confronted with the issues of late motherhood. On their path toward self-determination, one question echoes: How free are they, really, to live the lives they desire?",
      images: [
        "/images/mambo-maternica/image1.png", 
        "/images/mambo-maternica/image2.png", 
        "/images/mambo-maternica/image3.png",
        "/images/mambo-maternica/image4.png",
        "/images/mambo-maternica/image5.png"
      ],
      
      // Poster
      posterImage: "/images/mambo-maternica/image6.png",
      
      // Trailer
      trailer: "https://www.youtube-nocookie.com/embed/68y9p5MdeVs?rel=0",
      
      // Core production info
      writtenAndDirectedBy: "Borbála Nagy",
      
      // Cast information
      mainCast: [
        "Orsolya Török-Illyés", 
        "Rozália Székely", 
        "Vera Sipos", 
        "Zoltán Schmied", 
        "Bea Lass", 
        "Kati Zsurzs", 
        "Fabian Gerhardt", 
        "Mouloud Ayad", 
        "Anne-Sophie Marie"
      ],
      
      // Crew
      producer: "Petra Iványi (Lupa Pictures), Margarita Amineva-Jester (Voices Films)",
      coProducers: [
        "Julie Paratian (Sister Productions)", 
        "Daria Wichmann (DFFB)"
      ],
      directorOfPhotography: "Moritz Friese",
      editing: "László Dunai",
      soundDesign: "Tamás Bohács",
      originalScore: "Selma Mutal",
      
      // Producer logos (crew)
      productionLogos: [
        "/images/producers/lupa_tipo_logo_fekete copy.png",
        "/images/producers/VF_Logo_04-2022_015.png",
        "/images/producers/sister_logo_black.png"
      ],
      
      // Financing
      financedBy: [
        "Inkubátor Debut Film Program – Hungarian National Film Fund (Hungary)",
        "ALCA - Nouvelle Aquitaine (France)",
        "DFFB - German Film and Television Academy Berlin (Germany)",
        "Die Beauftragte der Bundesregierung für Kultur und Medien (Germany)"
      ],
      
      // Financing logos (hidden for now)
      financingLogos: [],
      
      // Awards and recognition
      awards: [
        {
          festival: "KinEst Fest",
          award: "3rd prize of the jury",
          year: "",
          location: "Italy",
          highlighted: true,
          image: "/images/awards/Kinefest_3rd_jury.png"
        },
        {
          festival: "KinEst Fest",
          award: "2nd prize of the audience",
          year: "",
          location: "Italy",
          highlighted: true,
          image: "/images/awards/Kinefest_2nd_audience.png"
        }
      ],
      
      // Festival invitations and participation (hidden for now - to be updated)
      invitations: [],
      
      // Festival selections
      festivals: [
        "Hungarian Film Week (Hungary) - Closing film",
        "International Festival Music & Cinema Marseille (France)",
        "Achtung Berlin - Opening film (Germany)",
        "Neisse Film Festival (Germany)",
        "TIFF - Transilvania International Film Festival (Romania)",
        "Lubuskie Film Summer (Poland)",
        "Ciné rencontres de Prades (France)",
        "European Film Festival Palić (Serbia)",
        "Filmpiknik (Hungary)",
        "Eva Filmmakers Fest (Romania)",
        "Filmtettfeszt (Romania)",
        "Filmkunsttage Sachsen-Anhalt (Germany)",
        "Alter-Native (Romania)",
        "Brazil New Visions (Brasil)",
        "Balkan Panorama (Turkey)"
      ]
    },
    {
      id: "land-of-glory",
      // Image framing: keep still and show more of the faces, less of the legs
      heroPosition: "50% 20%",
      heroStill: true,
      tilePosition: "50% 20%",
      title: "LAND OF GLORY",
      type: "Short fiction",
      duration: "27'",
      year: "2020",
      language: "Hungarian",
      originalTitle: "Pannónia dicsérete",
      seoDescription: "Borbála Nagy’s award-winning short follows a Hungarian school preparing for a visit from the prime minister, as one student plans a small act of rebellion.",
      synopsis: "A typical literature class in a typical Hungarian school—except today, the entire school is preparing for a visit from the Prime Minister. The school secretary struggles to keep order, especially when the ceremonial cake won't fit in the fridge. Meanwhile Márti, a seemingly unremarkable schoolgirl, hesitantly prepares a small act of rebellion.",
      images: [
        "/images/land-of-glory/image1.png",
        "/images/land-of-glory/image2.png",
        "/images/land-of-glory/image3.png",
        "/images/land-of-glory/image4.png",
        "/images/land-of-glory/image5.png"
      ],
      
      // Poster
      posterImage: "/images/land-of-glory/image6.png",
      
      // Trailer
      trailer: "https://player.vimeo.com/video/434508735",
      
      // Core production info
      writtenAndDirectedBy: "Borbála Nagy",
      coAuthor: "Judit Anna Bánházi",
      
      // Cast information
      mainCast: [
        "Hanna Angelus", 
        "Nóra Rainer-Micsinyei", 
        "Péter Janklovics", 
        "Zsuzsa Faragó",
        "Luca Nyáry",
        "Eszter Tompa"
      ],
      
      // Crew
      producer: "Margarita Amineva-Jester",
      directorOfPhotography: "Moritz Friese",
      editing: "László Dunai",
      soundDesign: "Tamás Bohács",
      
      // Financing
      financedBy: [
        "DFFB - German Film and Television Academy Berlin (Germany)",
        "Norbert Janssen Stiftung (Germany)"
      ],
      
      // Awards and recognition
      awards: [
        {
          festival: "GERMAN SHORT FILM AWARD",
          award: "Best short fiction",
          year: "",
          location: "",
          highlighted: true,
          featured: true,
          image: "/images/awards/German_short_fil_award.png"
        },
        {
          festival: "HUNGARIAN FILM CRITICS' PRIZE",
          award: "Best short film",
          year: "",
          location: "",
          highlighted: true,
          featured: true,
          image: "/images/awards/Hungarian_film_critics.jpg"
        },
        {
          festival: "Kurzfilmfestival Köln",
          award: "3rd prize of the jury",
          year: "",
          location: "Köln, Germany",
          highlighted: true,
          image: "/images/awards/KFFK.png"
        },
        {
          festival: "Kurzfilmfestival Köln",
          award: "Audience award",
          year: "",
          location: "Köln, Germany",
          highlighted: true,
          image: "/images/awards/KFFK2.png"
        },
        {
          festival: "Achtung Berlin",
          award: "Best medium-length film",
          year: "",
          location: "Berlin, Germany",
          highlighted: true,
          image: "/images/awards/achtung.png"
        },
        {
          festival: "Friss Hús",
          award: "Best Live-Action Short",
          year: "",
          location: "Budapest, Hungary",
          highlighted: true,
          image: "/images/awards/Frisshus.png"
        },
        {
          festival: "Drama ISFF",
          award: "Special prize for the best production",
          year: "",
          location: "Drama, Greece",
          highlighted: true,
          image: "/images/awards/DISFF.png"
        },
        {
          festival: "Alter-Native",
          award: "Grand award for the best short film",
          year: "",
          location: "Targu Mures, Romania",
          highlighted: true,
          image: "/images/awards/alter_native.jpg"
        },
        {
          festival: "Filmschoolfest",
          award: "Best production",
          year: "",
          location: "Munich, Germany",
          highlighted: true,
          image: "/images/awards/fest_munich.png"
        },
        {
          festival: "Malter",
          award: "2nd prize of the jury",
          year: "",
          location: "Debrecen, Hungary",
          highlighted: true,
          image: "/images/awards/Malter.jpg"
        },
        {
          festival: "Etiuda & Anima",
          award: "Honourable mention",
          year: "",
          location: "Krakow, Poland",
          highlighted: true,
          image: "/images/awards/Etiuda.png"
        },
        {
          festival: "Festival L'Europe autour de l'Europe",
          award: "Special mention",
          year: "",
          location: "Paris, France",
          highlighted: true,
          image: "/images/awards/Prix_sauvagae.jpg"
        },
        {
          festival: "BuSho",
          award: "Special mention",
          year: "",
          location: "Budapest, Hungary",
          highlighted: true,
          image: "/images/awards/busho.jpg"
        },
        {
          festival: "Stuttgarter Filmwinter",
          award: "Honorary mention",
          year: "",
          location: "Stuttgart, Germany",
          highlighted: true,
          image: "/images/awards/wand5.jpg"
        }
      ],
      
      // Festival selections
      festivals: [
        "Filmfestival Max Ophüls Preis (Germany)",
        "Filmfest Dresden (Germany)",
        "Poitiers Film Festival (France)",
        "Premiers Plans d'Angers (France)",
        "Tampere (Finland)",
        "Bamberger Kurzfilmtage (Germany)",
        "BUFF Malmö (Sweden)",
        "Go Short Nijmegen (Netherlands)",
        "Tel Aviv ISFF (Israel)",
        "Fünf Seen (Germany)",
        "Lubuskie (Poland)",
        "Tirana IFF (Albania)",
        "Finále Plzeň Festival (Czech Republic)",
        "Filmzeitkaufbeuren (Germany)",
        "Cinemira (Hungary)",
        "Filmtettfeszt (Romania)",
        "Visionär (Germany)"
      ]
    },
    {
      id: "everything-alright",
      // Film page: picture lifted above the title so the walking man stays visible
      heroPosition: "50% 100%",
      heroStill: true,
      heroLift: 24,
      title: "EVERYTHING ALRIGHT",
      type: "Short fiction",
      duration: "13'",
      year: "2019",
      language: "Hungarian",
      originalTitle: "Minden rendben",
      synopsis: "On his first day patrolling the border between Hungary and Serbia, Alpár is tasked with protecting his country from refugees. As he faces the harsh realities of life among the border guards, he soon realizes that surviving in this environment means abandoning his humanity.",
      images: [
        "/images/everything-alright/image1.png",
        "/images/everything-alright/image2.png",
        "/images/everything-alright/image3.png"
      ],
      
      // Poster
      posterImage: "/images/everything-alright/image4.png",
      
      // Trailer
      trailer: "https://player.vimeo.com/video/258494620",
      
      // Core production info
      writtenAndDirectedBy: "Borbála Nagy",
      
      // Cast information
      mainCast: [
        "Benett Vilmányi", 
        "Ákos Orosz"
      ],
      
      // Crew
      producer: "Luise Hauschild",
      directorOfPhotography: "Constantin Campean",
      editing: "László Dunai",
      soundDesign: "Tamás Bohács",
      
      // Financing
      financedBy: [
        "DFFB - German Film and Television Academy Berlin (Germany)",
        "Goethe Institut (Germany)"
      ],
      
      // Nominations
      nominations: [
        {
          festival: "GERMAN SHORT FILM AWARD",
          nomination: "German Short Film Award Nominee",
          year: "2018",
          location: "Germany",
          highlighted: true,
          image: "/images/awards/dkfp-logo.svg"
        },
        {
          festival: "BERLINALE",
          nomination: "German Film Critics Prize Nominee",
          year: "2019",
          location: "Germany",
          highlighted: true,
          image: "/images/awards/VDFK.png"
        }
      ],
      
      // Festival selections
      festivals: [
        "Tiburon Film Festival (USA)",
        "Tampere Film Festival (Finland)",
        "Interfilm Festival (Germany)",
        "Filmfest Dresden (Germany)",
        "Poitiers Film Festival (France)",
        "Festival International du Film de Nancy (France)",
        "Festival Européen du Film Court de Brest (France)",
        "Uppsala International Short Film Festival (Sweden)",
        "Alter-Native Film Festival (Romania)",
        "Tel Aviv ISFF (Israel)",
        "Achtung Berlin Festival (Germany)",
        "Wendland Shorts (Germany)",
        "Lubuskie Film Summer (Poland)",
        "Festival of Tolerance (Croatia)",
        "Landshut Short Film Festival (Germany)",
        "International Short Film Week Regensburg (Germany)"
      ]
    },
    {
      id: "asphalt-flowers",
      title: "ASPHALT FLOWERS",
      type: "Short fiction",
      duration: "18'",
      year: "2018",
      language: "German",
      originalTitle: "Asphaltblumen",
      synopsis: "Over the course of a sleepless night in Berlin, a bizarre encounter unfolds between two misfits, each struggling to escape the grip of loneliness. Based on a poem by György Petri.",
      images: [
        "/images/asphalt-flowers/image1.png",
        "/images/asphalt-flowers/image2.png",
        "/images/asphalt-flowers/image3.png",
        "/images/asphalt-flowers/image4.png"
      ],
      
      // Core production info
      writtenAndDirectedBy: "Borbála Nagy",
      
      // Cast information
      mainCast: [
        "Daniel Klausner", 
        "Kim Schnitzer"
      ],
      
      // Crew
      directorOfPhotography: "Constantin Campean",
      editing: "Borbála Nagy",
      soundDesign: "Andor Horváth",
      originalScore: "Endre Vazul Mándli",
      
      // Financing
      financedBy: [
        "DFFB - German Film and Television Academy Berlin (Germany)"
      ],
      
      // Awards and recognition
      awards: [
        {
          festival: "START INTERNATIONAL SHORT FILM FESTIVAL",
          award: "Diploma of the jury",
          year: "2018",
          location: "Baku, Azerbaijan",
          highlighted: true,
          image: "/images/awards/baku.png"
        }
      ],
      
      // Festival selections
      festivals: [
        "Lubuskie Film Summer (Poland)",
        "Oderkurz - Filmspektakel (Germany)",
        "DocLisboa International Film Festival (Portugal)"
      ]
    },
    {
      id: "cross-country-drive",
      // Film page: keep the faces at the top in view
      heroPosition: "50% 0%",
      heroStill: true,
      title: "CROSS-COUNTRY DRIVE",
      type: "Short fiction",
      duration: "20'",
      year: "2016",
      language: "German",
      originalTitle: "Auf Überlandfahrt",
      synopsis: "After their car breaks down, Anton and his friends find themselves stranded in the middle of nowhere. As they pass the time waiting for help, a seemingly innocent game takes an unexpected turn. What follows leaves Anton deeply unsettled, forcing him to confront his own conscience.",
      images: [
        "/images/cross-country-drive/image1.png",
        "/images/cross-country-drive/image2.png",
        "/images/cross-country-drive/image3.png"
      ],
      
      // Poster
      posterImage: "/images/cross-country-drive/image4.png",
      
      // Trailer
      trailer: "https://player.vimeo.com/video/194277577",
      
      // Core production info
      writtenAndDirectedBy: "Borbála Nagy",
      coAuthor: "Sabina Gröner",
      
      // Cast information
      mainCast: [
        "Sven Scheele", 
        "Benjamin Radjaipour", 
        "Valentin Erb", 
        "Luise Aschenbrenner"
      ],
      
      // Crew
      producer: "Senem Göcmen",
      directorOfPhotography: "Faraz Fesharaki",
      editing: "Borbála Nagy",
      soundDesign: "Tamás Bohács",
      originalScore: "Endre Vazul Mándli",
      
      // Financing
      financedBy: [
        "DFFB - German Film and Television Academy Berlin (Germany)"
      ],
      
      // Awards and recognition
      awards: [],
      
      // Festival selections
      festivals: [
        "International Film Festival Etiuda&Anima (Poland)",
        "Mecal pro Barcelona IFF (Spain)",
        "Geneva IFF (Switzerland)",
        "Bastau International Film Festival Of Student Films (Kazakhstan)",
        "International Film Festival \"Molodist\" (Ukraine)",
        "Ankara IFF (Turkey)",
        "Lubuskie Film Summer (Poland)",
        "Cinema City IFF (Serbia)",
        "First Step Film Festival (Albania)"
      ]
    },
    {
      id: "somewhere-else",
      // Film page: keep her face in view
      heroPosition: "50% 15%",
      heroStill: true,
      title: "SOMEWHERE ELSE",
      type: "Short fiction",
      duration: "15'",
      year: "2015",
      language: "German",
      originalTitle: "Irgendwo Anders",
      synopsis: "Eight-year-old Sebastian has never met his father. Longing for a connection, he escapes into a fantasy world where his parents are still together. But as painful memories of his mother begin to seep in, the illusion starts to crumble—forcing Sebastian to seek answers somewhere else.",
      images: [
        "/images/somewhere-else/image1.png",
        "/images/somewhere-else/image2.png",
        "/images/somewhere-else/image3.png",
        "/images/somewhere-else/image4.png",
        "/images/somewhere-else/image5.png"
      ],
      
      // Poster
      posterImage: "/images/somewhere-else/image6.png",
      
      // Trailer
      trailer: "https://player.vimeo.com/video/133333994",
      
      // Core production info
      writtenAndDirectedBy: "Borbála Nagy",
      coAuthor: "Halina Joanna Rasinski",
      
      // Cast information
      mainCast: [
        "Vin Kumorek", 
        "Tinka Fürst", 
        "Levente Orbán"
      ],
      
      // Crew
      producer: "Margarita Amineva-Jester",
      directorOfPhotography: "Marianne Andrea Borowiec",
      editing: "Borbála Nagy, Máté Feles",
      soundDesign: "Tamás Bohács",
      originalScore: "Boti Ikvai-Szabó",
      
      // Financing
      financedBy: [
        "DFFB - German Film and Television Academy Berlin (Germany)"
      ],
      
      // Awards and recognition
      awards: [
        {
          festival: "ACHTUNG BERLIN",
          award: "Special mention",
          year: "2015",
          location: "Germany",
          highlighted: true,
          image: "/images/awards/achtung2016.png"
        }
      ],
      
      // Festival selections
      festivals: [
        "FIPA – Festival international de programmes audiovisuels (France)",
        "Zsigmond Vilmos Film Festival (Hungary)",
        "In the Palace ISFF (Bulgaria)",
        "Lubuskie Film Summer (Poland)",
        "BuSho - Budapest Short Film Festival (Hungary)",
        "Toamna la Voronet IFF (Romania)",
        "International Izmir Short Film Festival (Turkey)",
        "Ruberoid Festival (Germany)",
        "Córtex Film Festival (Portugal)",
        "Short Screens (Belgium)",
        "Slow Film Fest (Hungary)"
      ]
    },
    {
      id: "about-me-and-you",
      // Wide stills shown in their own shape, not cropped to 16:9
      imageRatios: {
        "/images/about-me-and-you/image2.png": "1600 / 714",
        "/images/about-me-and-you/image3.png": "1600 / 670",
        "/images/about-me-and-you/image4.png": "1600 / 702",
        "/images/about-me-and-you/image5.png": "1600 / 702",
      },
      title: "ABOUT ME AND YOU",
      type: "Short fiction",
      duration: "14'",
      year: "2015",
      language: "German",
      originalTitle: "von mir und dir",
      synopsis: "Lisa and Patrick are close friends. After a night out, they return to her apartment to say goodbye. But when Lisa turns out to be too drunk, Patrick chooses to stay and look after her. As the night unfolds, something shifts between them—changing their relationship in ways neither expected.",
      images: [
        "/images/about-me-and-you/image1.png",
        "/images/about-me-and-you/image2.png",
        "/images/about-me-and-you/image3.png",
        "/images/about-me-and-you/image4.png",
        "/images/about-me-and-you/image5.png"
      ],
      
      // Trailer
      trailer: "https://player.vimeo.com/video/133163847",
      
      // Core production info
      directedBy: "Borbála Nagy",
      script: "Borbála Nagy, Sabina Gröner",
      
      // Cast information
      mainCast: [
        "Benjamin Radjaipour", 
        "Luise Deborah Daberkow"
      ],
      
      // Crew
      directorOfPhotography: "Moritz Friese",
      editing: "Borbála Nagy",
      soundDesign: "Tamás Bohács",
      originalScore: "Boti Ikvai-Szabó",
      
      // Financing
      financedBy: [
        "DFFB - German Film and Television Academy Berlin (Germany)"
      ],
      
      // Awards and recognition
      awards: [],
      
      // Festival selections
      festivals: [
        "International Film Festival Tofifest (Poland)",
        "Copenhagen Short Film Festival (Denmark)",
        "Gässli Film Festival (Switzerland)",
        "Flensburger Kurzfilmtage (Germany)"
      ]
    },
    {
      id: "hannah",
      title: "HANNAH",
      type: "Short fiction",
      duration: "7'",
      year: "2013",
      language: "Hungarian, German",
      originalTitle: "Hannah",
      synopsis: "Two elderly men wander through the Jewish cemetery in Berlin, searching for the grave of their long-lost friend, Hannah, whom they haven't seen in decades. As they make their way among the tombstones, old stories begin to resurface. Nostalgia, jealousy, and a patchwork of memories intertwine as they recall the past, each with their own version of the truth.",
      images: [
        "/images/hannah/image2.png",
        "/images/hannah/image1.png",
        "/images/hannah/image3.png",
        "/images/hannah/image4.png"
      ],
      
      // Trailer
      trailer: "https://player.vimeo.com/video/133333993",
      
      // Core production info
      writtenAndDirectedBy: "Borbála Nagy",
      coAuthor: "Halina Joanna Rasinski",
      
      // Cast information
      mainCast: [
        "Miklós Kőniger", 
        "István Hézső", 
        "Javeh Asefdjah"
      ],
      
      // Crew
      directorOfPhotography: "Susanne Heinrich",
      editing: "Borbála Nagy",
      soundDesign: "Tamás Bohács",
      
      // Financing
      financedBy: [
        "DFFB - German Film and Television Academy Berlin (Germany)"
      ],
      
      // Awards and recognition
      awards: [],
      
      // Festival selections
      festivals: []
    }
];

// Export films and vision content
export const films = staticFilmsData;

// Commercial works: one tile in the works list, one page (/works/commercials).
// Paste each YouTube link (or just its ID) into `youtube`.
export type CommercialVideo = { label?: string; youtube: string }
export type CommercialWork = {
  year: string
  title: string
  kind: string
  credits: { label: string; value: string }[]
  videos: CommercialVideo[]
}

export const commercials: {
  id: string
  title: string
  type: string
  years: string
  /** Optional still for the tile; without one the first video's frame is used */
  image?: string
  works: CommercialWork[]
} = {
  id: "commercials",
  title: "COMMERCIAL WORKS",
  type: "Commercials",
  years: "2017–2025",
  works: [
    {
      year: "2025",
      title: "BOOKS WORTH THE TRIP",
      kind: "Ad campaign",
      credits: [
        { label: "Producer", value: "Compact TV (Hungary)" },
        { label: "Client", value: "Margó Festival of Literature and Book Fair & VOLVO (Hungary)" },
      ],
      videos: [{ youtube: "https://www.youtube.com/watch?v=NbLkPJEyb1Y" }],
    },
    {
      year: "2020",
      title: "FESSH CONFERENCE",
      kind: "Image video",
      credits: [
        { label: "Client", value: "FESSH – Federation of European Societies for Surgery of the Hand (Switzerland)" },
      ],
      videos: [
        // Short version: https://www.youtube.com/watch?v=sHTyOaQtMZY is "Video unavailable"
        // on YouTube (private/deleted?). Put it back in `youtube` once it is public.
        { label: "Short version", youtube: "" },
        { label: "Long version", youtube: "https://www.youtube.com/watch?v=zCO1b2RVYSI" },
      ],
    },
    {
      year: "2017",
      title: "MIKLÓS BERCSÉNYI SCHOOL",
      kind: "Image video",
      credits: [
        { label: "Client", value: "Miklós Bercsényi Agri-Food Industry School (Hungary)" },
      ],
      videos: [{ youtube: "https://www.youtube.com/watch?v=60WZdbZt56M" }],
    },
  ],
};

/** YouTube ID from a full link (watch?v=, youtu.be/, shorts/, embed/) or a bare ID */
export function youtubeId(link: string): string {
  const value = link.trim()
  if (!value) return ""
  const match = value.match(/(?:v=|youtu\.be\/|shorts\/|embed\/)([\w-]{11})/)
  if (match) return match[1]
  return /^[\w-]{11}$/.test(value) ? value : ""
}

/** Order of the film pages + the commercials page, for "previous / next" */
export const workSequence = [
  ...staticFilmsData.map((film) => ({ id: film.id, title: film.title })),
  { id: "commercials", title: "COMMERCIAL WORKS" },
];

/** Tile image for the commercials: a chosen still, or the first video's frame */
export function commercialsImage(): string {
  if (commercials.image) return commercials.image
  for (const work of commercials.works) {
    for (const video of work.videos) {
      const id = youtubeId(video.youtube)
      if (id) return `https://i.ytimg.com/vi/${id}/maxresdefault.jpg`
    }
  }
  return ""
}

export const vision = {
  title: "Vision",
  statement: `“I believe that stories told through the female gaze create space for more honest portrayals of human experience, fostering empathy and a deeper understanding of our world.” 
In her work, Borbála Nagy examines the social structures that influence our lives, questioning power and inequality. She aims to provoke dialogue and to reshape collective narratives. For her, cinema is more than storytelling–it's a catalyst for reflection and change. 
Questions of loneliness, identity, and self-ownership frequently emerge in her movies, alongside themes of gender, migration, the impact of oppression, and the possibilities of resistance.
Fascinated by human nature, she explores how true character emerges when faced with a moral dilemma. These pivotal moments of self-confrontation, seen against the societal mirror, reveal the essence of the individual. 
Despite the weight of her subjects, she finds humor in everyday absurdities, looking at life through a lens of irony.
`,
  quote: ""
};