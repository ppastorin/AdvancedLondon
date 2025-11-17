import { type Attraction, type InsertAttraction, type Category } from "@shared/schema";
import { randomUUID } from "crypto";

export interface IStorage {
  getAllAttractions(): Promise<Attraction[]>;
  getAttractionsByCategory(category: Category): Promise<Attraction[]>;
  getAttractionByCode(code: string): Promise<Attraction | undefined>;
  searchAttractions(query: string): Promise<Attraction[]>;
  getCategories(): Promise<{ category: Category; count: number }[]>;
}

export class MemStorage implements IStorage {
  private attractions: Map<string, Attraction>;

  constructor() {
    this.attractions = new Map();
    this.seedData();
  }

  private seedData() {
    const attractionsData: InsertAttraction[] = [
      // Areas (A)
      {
        code: "A1",
        category: "A",
        title: "Kynance Mews",
        description: "Kynance Mews in South Kensington is known for its stone facades and Victorian architecture, making it one of the most beautiful and desirable mews in the city. Between Gloucester Road and Launceston Place, with one end terminating in a cul-de-sac, it has houses built in the Victorian style and often covered in vines, adding a touch of green in spring and autumn. Like all mews, it was originally built as stables and coach houses, in this case for Cornwall Gardens, and later transformed into residential homes.",
        openingTimes: "24/7",
        price: "Free",
        visitingTime: "15'",
        nearbyAttractions: ["S1"],
        googleMapsCode: "GR5X+MP London",
        latitude: 51.4999,
        longitude: -0.1813,
      },
      {
        code: "A2",
        category: "A",
        title: "Mount Street Gardens",
        description: "Mount Street Gardens is an enchanting garden located in the heart of the Mayfair district. Originally created in 1889, these public gardens offer an oasis of tranquility and greenery in the very center of the city. Located between Mount Street and South Audley Street, near the Church of the Annunciation (they were originally the church's cemetery), they host a wide variety of trees, flower beds, and benches, perfect for a moment of relaxation.",
        openingTimes: "Mon-Sun 7-21",
        price: "Free",
        visitingTime: "15'",
        nearbyAttractions: ["A4", "O1", "O2"],
        googleMapsCode: "GR6X+8P London",
        latitude: 51.5109,
        longitude: -0.1512,
      },
      {
        code: "A3",
        category: "A",
        title: "Roupell Street",
        description: "Roupell Street is located in the Waterloo district of London and is part of a historic conservation area dating back to the 1820s. This street is a real \"time capsule\" offering a unique glimpse into Victorian London. The street is named after John Roupell, a gold refiner who began building low-cost houses in this previously marshy area in the 1820s. The houses are in Georgian style and have remained virtually intact, despite the destruction caused by the bombings of World War II and the pressure of urban development. Roupell Street has been used as a location for many films and TV series, including Mr. Selfridge, Call the Midwife, and Doctor Who.",
        openingTimes: "24/7",
        price: "Free",
        visitingTime: "15'",
        nearbyAttractions: ["V2"],
        googleMapsCode: "GV5Q+XC London",
        latitude: 51.5098,
        longitude: -0.1118,
      },
      {
        code: "A4",
        category: "A",
        title: "Shepherd Market",
        description: "Shepherd Market is a picturesque area located in the heart of Mayfair. Originally conceived by Edward Shepherd in the early 18th century, this historic area has retained much of its original charm and is now known for its unique character and lively atmosphere. Inaugurated in 1735 as a two-week market and an annual fair, it soon attracted a diverse clientele, from artists to aristocrats. The area is characterized by cobbled streets, Georgian terraced houses, and quaint courtyards, boutiques, and restaurants, offering a fascinating contrast with the surrounding architecture.",
        openingTimes: "24/7",
        price: "Free",
        visitingTime: "15'-120'",
        nearbyAttractions: ["A2", "O1", "O2"],
        googleMapsCode: "GR6V+9M London",
        latitude: 51.5083,
        longitude: -0.1506,
      },
      // Buildings (B)
      {
        code: "B1",
        category: "B",
        title: "Trellick Tower",
        description: "Trellick Tower is an iconic residential building located in the Kensal Town district. Designed by architect Ernő Goldfinger, it was completed in 1972 and stands as one of the most notable examples of brutalist architectural style. With its 31 floors and a height of 98 meters, it features a distinctive design and a separate structure that houses elevators and stairs, connected to the main tower by aerial walkways at regular intervals. Initially criticized for its austere appearance and social degradation, it has become a cultural icon and a symbol of the community over the years. It was listed as a Grade II* building.",
        openingTimes: "24/7",
        price: "Free",
        visitingTime: "15'",
        nearbyAttractions: [],
        googleMapsCode: "GQ25+MC London",
        latitude: 51.5216,
        longitude: -0.2093,
      },
      {
        code: "B2",
        category: "B",
        title: "Granada Bingo Hall",
        description: "The Granada Bingo Hall in Tooting is a historic building of great architectural value. Originally built as an Art Deco cinema in the 1930s, it was later converted into a bingo hall and is now known as Buzz Bingo Tooting. It is considered one of the most sumptuous cinemas in the UK, with architecture reminiscent of the cinema palaces of the 1920s and 1930s. Opened in 1931 as Granada Cinema, it hosted concerts by great artists such as Frank Sinatra, the Beatles, and the Rolling Stones. It was designated as a Grade I listed building in 2000.",
        openingTimes: "24/7 (approx)",
        price: "£",
        visitingTime: "15'-360'",
        nearbyAttractions: [],
        googleMapsCode: "CP4M+JC London",
        latitude: 51.4265,
        longitude: -0.1667,
      },
      {
        code: "B3",
        category: "B",
        title: "Canonbury Tower",
        description: "Canonbury Tower is a Tudor tower located in Islington. Built between 1509 and 1532 for the Prior and Canons of St. Bartholomew's, it is the oldest structure in Islington and a Grade II* listed building. It is made of stone and brick, typical of the Tudor style. The tower has been owned by many historical figures, including Thomas Cromwell and Francis Bacon. Cromwell wrote a letter from the tower in 1535. The tower was restored between 1907 and 1908 by the 5th Marquess of Northampton. Today, Canonbury Tower is used as a Masonic research center and is occasionally open to the public for guided tours.",
        openingTimes: "24/7",
        price: "Free",
        visitingTime: "10'",
        nearbyAttractions: ["M4", "P2"],
        googleMapsCode: "GW9J+4C London",
        latitude: 51.5379,
        longitude: -0.0936,
      },
      {
        code: "B4",
        category: "B",
        title: "Michelin House",
        description: "Michelin House is a historic building built in 1911, originally designed as the headquarters of Michelin in the UK. Clearly Art Deco, it is known for its characteristic stained glass windows, depicting iconic characters like Bibendum, the famous Michelin Man. Today, the building houses the restaurant Bibendum, led by the renowned chef Claude Bosi, who has received two Michelin stars for his exceptional contemporary French cuisine. In the 1980s, the building was renovated and transformed by Sir Terence Conran and Paul Hamlyn, who preserved and enhanced its historic features.",
        openingTimes: "24/7",
        price: "Free",
        visitingTime: "10'",
        nearbyAttractions: [],
        googleMapsCode: "GR3X+MP London",
        latitude: 51.4939,
        longitude: -0.1687,
      },
      // Museums (M)
      {
        code: "M1",
        category: "M",
        title: "Wellcome Collection",
        description: "The Wellcome Collection is a unique museum that explores the connection between medicine, art, and life. Founded by Sir Henry Wellcome, a philanthropist and collector passionate about medical history, it hosts a wide range of exhibitions. You'll find everything from ancient medical equipment to contemporary artworks that reflect themes of health and well-being. The museum is known for its interactive and provocative exhibits that stimulate curiosity and dialogue about what it means to be human. It has an excellent café, a large and rich shop, and an amazing reading room where you can spend some time relaxing.",
        openingTimes: "Tue-Sun 10-18",
        price: "Free",
        visitingTime: "60'-120'",
        nearbyAttractions: [],
        googleMapsCode: "GVG8+9C London",
        latitude: 51.5259,
        longitude: -0.1338,
      },
      {
        code: "M2",
        category: "M",
        title: "Sir John Soane's Museum",
        description: "Sir John Soane's Museum in Lincoln's Inn Fields is the house-museum of the neoclassical architect Sir John Soane. Founded in 1837, the museum has been preserved exactly as Soane left it at the time of his death, with a vast collection of over 45,000 objects, including architectural drawings, models, paintings, sculptures, and antiquities. The museum is renowned for its unique and fascinating atmosphere, with narrow rooms and passages decorated with Soane's collections. Some of the most notable pieces include works by Canaletto, Turner, Hogarth, and Joshua Reynolds.",
        openingTimes: "Wed-Sun 10-17",
        price: "Free",
        visitingTime: "45'-90'",
        nearbyAttractions: ["M3", "O1"],
        googleMapsCode: "GV8M+R2 London",
        latitude: 51.5170,
        longitude: -0.1168,
      },
      {
        code: "M3",
        category: "M",
        title: "The Photographers' Gallery",
        description: "The Photographers' Gallery in London is the first public gallery in the United Kingdom dedicated to photography, founded in 1971. The gallery offers three floors of world-class exhibition spaces, an education studio, and a small café. It is known for exploring and promoting photography in all its forms, presenting exhibitions by international photographers such as Juergen Teller, Sebastião Salgado, Gordon Parks, and others. In addition to a well-stocked shop with photography books and magazines, the gallery also has an outdoor exhibition area.",
        openingTimes: "Mon-Sun 10-18",
        price: "£",
        visitingTime: "60'-120'",
        nearbyAttractions: ["M2", "O1"],
        googleMapsCode: "GV76+X9 London",
        latitude: 51.5145,
        longitude: -0.1387,
      },
      {
        code: "M4",
        category: "M",
        title: "Museum of the Home",
        description: "The Museum of the Home explores how domestic life has evolved over the centuries. Step into Rooms Through Time to see changing interiors, wander the Home Galleries to reflect on everyday life, and stroll the Gardens Through Time, which mirror shifts in society and style. With exhibitions, family days, and festivals, it's a lively place to discover the past—and rethink the present.",
        openingTimes: "Tue-Sun 10-17",
        price: "Free",
        visitingTime: "60'-120'",
        nearbyAttractions: ["B3", "P2", "S2"],
        googleMapsCode: "GWJF+JC London",
        latitude: 51.5312,
        longitude: -0.0764,
      },
      // Oddities (O)
      {
        code: "O1",
        category: "O",
        title: "Brown Hart Gardens",
        description: "Brown Hart Gardens are a green oasis in the heart of Mayfair, London. These terraced gardens were created in 1906 above the former Duke Street electricity substation, designed by architect Sir Stanley Peach. In 2013, the gardens were renovated with the installation of a new drainage system, stone benches, and a water feature designed by Andrew Ewing. Today, they offer a serene and welcoming spot—perfect for a break from the bustle of the city.",
        openingTimes: "Mon-Sun 8-20",
        price: "Free",
        visitingTime: "15'",
        nearbyAttractions: ["A2", "A4", "M3", "O2"],
        googleMapsCode: "GR7X+7C London",
        latitude: 51.5131,
        longitude: -0.1518,
      },
      {
        code: "O2",
        category: "O",
        title: "Annabel's",
        description: "L'Annabel's Club è uno dei club privati più eleganti e famosi di Londra. Fondato nel 1963 da Mark Birley prende il nome dalla sua moglie, Lady Annabel Vane-Tempest-Stewart. Annabel's è noto per il suo superbo servizio, la cucina di prima classe e l'intrattenimento senza eguali. Il club ha una lunga storia di ospitare celebrità e membri dell'aristocrazia britannica e internazionale. Annabel's è famoso per la sua atmosfera sofisticata e le installazioni artistiche montate sulla sua facciata per le ricorrenze principali.",
        openingTimes: "24/7",
        price: "Free (exterior)",
        visitingTime: "10'",
        nearbyAttractions: ["A2", "A4", "O1"],
        googleMapsCode: "GV53+MF London",
        latitude: 51.5086,
        longitude: -0.1462,
      },
      {
        code: "O3",
        category: "O",
        title: "Fake no.10",
        description: "The Fake 10 Downing Street is located at 10 Adam Street, near the Strand, about 800 meters from Downing Street. This building, designed by the architect Robert Adam in the 18th century, has a front door that closely resembles the famous one at 10 Downing Street, the official residence of the British Prime Minister. The door at 10 Adam Street has some obvious differences compared to Downing Street's, such as a standard gold door knocker and a tilted number '0'. Nevertheless, the resemblance to the real Downing Street is quite striking.",
        openingTimes: "24/7",
        price: "Free",
        visitingTime: "10'",
        nearbyAttractions: [],
        googleMapsCode: "GV6C+8M London",
        latitude: 51.5107,
        longitude: -0.1228,
      },
      {
        code: "O4",
        category: "O",
        title: "Leinster Gardens False Facades",
        description: "Leinster Gardens contains two false building facades at 23-24 Leinster Gardens. These facades were built in the 1860s to disguise a section of the Metropolitan Railway while maintaining the uniform appearance of the terrace. Behind these facades is just open railway cutting. The windows are painted black and the doors are fake, providing an optical illusion of occupied houses.",
        openingTimes: "24/7",
        price: "Free",
        visitingTime: "10'",
        nearbyAttractions: ["P1"],
        googleMapsCode: "GQ8V+MF London",
        latitude: 51.5167,
        longitude: -0.1872,
      },
      // Parks (P)
      {
        code: "P1",
        category: "P",
        title: "Italian Gardens",
        description: "The Italian Gardens lie in the heart of Kensington Gardens, London. Created in the 1860s for Queen Victoria by Prince Albert, they feature four large water basins with Carrara marble and Portland stone fountains, along with statues and urns. Inspired by the gardens of Osborne House on the Isle of Wight, they were restored in 2011 to their original splendour. Surrounded by water lilies, yellow irises, and purple reeds, the gardens remain a serene and historic retreat.",
        openingTimes: "Mon-Sun 6-21",
        price: "Free",
        visitingTime: "30'",
        nearbyAttractions: ["O4"],
        googleMapsCode: "GR6F+7Q London",
        latitude: 51.5106,
        longitude: -0.1767,
      },
      {
        code: "P2",
        category: "P",
        title: "Dalston Eastern Curve Garden",
        description: "The Dalston Eastern Curve Garden is a green oasis created in 2010 on a former railway line, offering much-needed public space in one of London's busiest areas. It features wildlife-friendly trees, plants that attract butterflies and bees, and beds for herbs and vegetables. A small café serves drinks, homemade cakes, and local brews, with proceeds supporting the garden. Community events, like the Dalston Pumpkin Lantern Festival, bring people of all ages together.",
        openingTimes: "Mon-Sun 12-20",
        price: "Free",
        visitingTime: "15'-60'",
        nearbyAttractions: ["B3", "M4"],
        googleMapsCode: "GWWG+PH London",
        latitude: 51.5463,
        longitude: -0.0740,
      },
      // Religious (R)
      {
        code: "R1",
        category: "R",
        title: "St Bartholomew the Great",
        description: "St Bartholomew the Great is one of the oldest churches in London. Founded in 1123 by Rahere, a prebendary of St Paul's Cathedral and an Augustinian canon, the church is an outstanding example of medieval architecture. It combines Norman and Gothic elements, with a stone façade and an interior rich in architectural detail. It is a Grade I listed building, recognising its historical and architectural significance. Particularly striking is the Tudor gate leading onto the square, rediscovered only in recent decades. The church is also well known for having been used as a setting in several scenes of Four Weddings and a Funeral.",
        openingTimes: "Mon-Sun 10-17",
        price: "Free",
        visitingTime: "30'",
        nearbyAttractions: [],
        googleMapsCode: "GW92+H4 London",
        latitude: 51.5189,
        longitude: -0.0999,
      },
      {
        code: "R2",
        category: "R",
        title: "Buddhapadipa Temple",
        description: "The Buddhapadipa Temple is the first Thai Theravada Buddhist temple built outside Asia. It serves as a centre for meditation, Buddhist education, and Thai culture. Completed in 1982, it houses three Buddha statues, including the Black Buddha, an ancient bronze statue from the Sukhothai period. Under royal Thai patronage, the temple received its royal consecration in 1982. It offers daily services, meditation classes, and lectures, mainly on Saturday and Sunday afternoons, and is also known for educational visits. Surrounded by beautifully maintained gardens, the temple provides a serene and peaceful setting, ideal for meditation and retreat.",
        openingTimes: "Mon-Sun 9-18",
        price: "Free",
        visitingTime: "30'-60'",
        nearbyAttractions: [],
        googleMapsCode: "CQJH+7Q London",
        latitude: 51.4280,
        longitude: -0.2717,
      },
      // Shopping (S)
      {
        code: "S1",
        category: "S",
        title: "Japan House London",
        description: "Japan House London is a cultural centre located in Kensington, opened in 2018, offering a variety of experiences to explore Japanese culture through art, design, cuisine, innovation, and technology. The gallery hosts seasonal themed exhibitions, events, screenings, lectures, workshops, performances, and online demonstrations, most of them free. The AKIRA Restaurant provides a unique Japanese dining experience, with meals served on carefully selected tableware. The shop area features curated Japanese products, accompanied by the stories of the artisans and designers who create them. The café is also excellent.",
        openingTimes: "Mon-Sun 10-20",
        price: "Free",
        visitingTime: "30'-120'",
        nearbyAttractions: ["A1"],
        googleMapsCode: "GR25+H8 London",
        latitude: 51.5009,
        longitude: -0.1911,
      },
      {
        code: "S2",
        category: "S",
        title: "Columbia Road Flower Market",
        description: "Columbia Road Flower Market in Shoreditch is one of London's most beloved markets, held every Sunday from 8 a.m. to 3 p.m., rain or shine. Stalls overflow with fresh flowers, plants, bulbs, and gardening supplies, many run by independent traders who've been here for generations. Alongside the blooms, you'll find shops selling cheeses, jams, and other treats, plus cafés and pubs. Originally created as a Sunday market for the local Jewish community, it also gave Covent Garden and Spitalfields traders a place to sell their surplus.",
        openingTimes: "Sun 8-15",
        price: "Free",
        visitingTime: "60'-120'",
        nearbyAttractions: ["M4"],
        googleMapsCode: "GWHJ+M3 London",
        latitude: 51.5292,
        longitude: -0.0688,
      },
      // Views (V)
      {
        code: "V1",
        category: "V",
        title: "Stave Hill",
        description: "Stave Hill is located within Stave Hill Ecological Park in Rotherhithe, southeast London. Covering about 5.2 acres, the park was created on land once occupied by the Surrey Commercial Docks. Stave Hill itself is an artificial mound, around 30 metres high, built from waste and debris left over from the redevelopment of the old dockyards. From its viewing platform, there are spectacular views of Canary Wharf, the City of London, and much of south and central London. On clear days, the view stretches as far as Wembley Stadium.",
        openingTimes: "24/7",
        price: "Free",
        visitingTime: "15'",
        nearbyAttractions: [],
        googleMapsCode: "GX25+HW London",
        latitude: 51.5009,
        longitude: 0.0407,
      },
      {
        code: "V2",
        category: "V",
        title: "Oxo Tower",
        description: "The Oxo Tower, once a 19th-century power station and later a warehouse for the Liebig Company, was rebuilt in Art Deco style in 1928–29 by Albert Moore. Its tower windows cleverly form the letters OXO, sidestepping advertising bans of the time. Today it houses craft shops, galleries, and dining spots, with a free 8th-floor viewing platform offering sweeping views of London, including St Paul's and the Millennium Bridge.",
        openingTimes: "Mon-Sun 12-21:30",
        price: "Free",
        visitingTime: "15'",
        nearbyAttractions: ["A3"],
        googleMapsCode: "GV5R+9M London",
        latitude: 51.5085,
        longitude: -0.1083,
      },
    ];

    attractionsData.forEach((data) => {
      const id = randomUUID();
      const attraction: Attraction = { ...data, id };
      this.attractions.set(id, attraction);
    });
  }

  async getAllAttractions(): Promise<Attraction[]> {
    return Array.from(this.attractions.values());
  }

  async getAttractionsByCategory(category: Category): Promise<Attraction[]> {
    return Array.from(this.attractions.values()).filter(
      (a) => a.category === category
    );
  }

  async getAttractionByCode(code: string): Promise<Attraction | undefined> {
    return Array.from(this.attractions.values()).find(
      (a) => a.code === code
    );
  }

  async searchAttractions(query: string): Promise<Attraction[]> {
    const lowerQuery = query.toLowerCase();
    return Array.from(this.attractions.values()).filter(
      (a) =>
        a.title.toLowerCase().includes(lowerQuery) ||
        a.description.toLowerCase().includes(lowerQuery) ||
        a.code.toLowerCase().includes(lowerQuery)
    );
  }

  async getCategories(): Promise<{ category: Category; count: number }[]> {
    const categoryCounts = new Map<Category, number>();
    
    Array.from(this.attractions.values()).forEach((attraction) => {
      const current = categoryCounts.get(attraction.category) || 0;
      categoryCounts.set(attraction.category, current + 1);
    });

    return Array.from(categoryCounts.entries()).map(([category, count]) => ({
      category,
      count,
    }));
  }
}

export const storage = new MemStorage();
