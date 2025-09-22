// server.js
const express = require("express");
const app = express();
const PORT = 3000;

// Activities data
const activities = {
  "Cape Town": {
    Sunny: [
      "Hike Table Mountain, Lion’s Head or Devil’s Peak",
      "Visit beaches like Muizenberg, Boulders Beach (penguins), or swim in tidal pools",
      "Scenic drive (Chapman’s Peak), picnic in Kirstenbosch or the Winelands"
    ],
    Rainy: [
      "Museums – Iziko museums, South African Museum, Zeitz MOCAA",
      "Afternoon tea (e.g. at Mount Nelson) or cozy cafés",
      "Shopping – V&A Waterfront, indoor malls",
      "Visit the Two Oceans Aquarium"
    ],
    Windy: [
      "Coastal drives like Chapman’s Peak",
      "Indoor markets or sheltered lookout points",
      "Surfing/kite-surfing if experienced",
      "Indoor art galleries or wine tastings"
    ],
    Cloudy: [
      "Walk in Kirstenbosch or Company Gardens",
      "Grey-day photography at Sea Point promenade",
      "Museums or indoor cultural spaces",
      "Local food tours, markets",
      "Relax in cafés"
    ]
  },

  "Johannesburg": {
    Sunny: [
      "Outdoor markets and food stalls",
      "Walter Sisulu Botanical Gardens",
      "Picnics in parks",
      "Outdoor cultural or music events"
    ],
    Rainy: [
      "Apartheid Museum, Origins Centre",
      "Indoor go-karting, arcade, trampoline parks",
      "Art galleries, indoor cafés",
      "Cooking classes",
      "Mall shopping"
    ],
    Windy: [
      "Covered markets or cafés with a view",
      "Rooftop bars with wind breaks",
      "Indoor climbing or sports"
    ],
    Cloudy: [
      "Street art walks and photography",
      "Museums and galleries",
      "Cafés and bookstores",
      "Cultural workshops or classes"
    ]
  },

  "Pretoria": {
    Sunny: [
      "Treetop adventure at Acrobranch Pretoria North",
      "Union Buildings gardens, cycling or walking",
      "Hartbeespoort Dam for outdoor fun",
      "Visit monuments and historical sites"
    ],
    Rainy: [
      "Ditsong National Museum of Natural History, Voortrekker Monument indoor exhibits",
      "Cultural and dining experiences",
      "Shopping malls",
      "Art or cooking workshops"
    ],
    Windy: [
      "Sheltered outdoor markets",
      "Indoor vantage points with views",
      "Museums and cultural centres"
    ],
    Cloudy: [
      "Light outdoor sightseeing with gear",
      "Historical sites",
      "Cafés and casual dining"
    ]
  },

  "Durban": {
    Sunny: [
      "Golden Mile beaches and promenade",
      "Surfing and water sports",
      "uShaka Marine World",
      "Outdoor food markets",
      "Sunset beach walks"
    ],
    Rainy: [
      "Aquariums and natural history museums",
      "Shopping malls, movies",
      "Kids’ indoor play centres",
      "Cafés, restaurants, cooking classes",
      "Local art galleries"
    ],
    Windy: [
      "Sheltered promenades",
      "Indoor entertainment and shopping",
      "Sea walks with protection",
      "Indoor dining and coffee shops"
    ],
    Cloudy: [
      "Coastal walks if safe",
      "Café hopping with sea views",
      "Indoor museums and cultural centres",
      "Food markets"
    ]
  }
};

// Route to fetch activities
app.get("/activities/:city/:weather", (req, res) => {
  const { city, weather } = req.params;
  const cityData = activities[city];
  if (cityData && cityData[weather]) {
    res.json({ city, weather, activities: cityData[weather] });
  } else {
    res.status(404).json({ error: "City or weather not found" });
  }
});

// Root route
app.get("/", (req, res) => {
  res.send("Welcome! Use /activities/:city/:weather to get suggestions.");
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
