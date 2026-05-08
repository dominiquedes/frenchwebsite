/**
 * Destination content sourced from project brief (French regions & overseas territories).
 */

export const regions = [
  {
    id: 'alpes',
    title: 'Les Alpes',
    subtitle: 'Chamonix, Courchevel, Annecy — peaks, lakes, and four-season adventure',
    banner: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d6/Chamonix-Mont-Blanc_sunrise_%40_Refuge_de_Bellachat_01.jpg/1280px-Chamonix-Mont-Blanc_sunrise_%40_Refuge_de_Bellachat_01.jpg',
      alt: 'Sunrise over the Mont-Blanc massif from Refuge de Bellachat, near Chamonix',
      credit: 'Wikimedia Commons — CC BY-SA',
    },
    gallery: [
      {
        src: "https://commons.wikimedia.org/wiki/Special:FilePath/Sud_du_Lac_d'Annecy_vu_du_Semnoz_en_fin_d'%C3%A9t%C3%A9_(2020).JPG?width=1024",
        alt: 'View of the south end of Lake Annecy from Semnoz',
        caption: 'Lake Annecy',
      },
    ],
    groups: [
      {
        title: 'Places to stay',
        type: 'venues',
        venues: [
          {
            name: 'Hôtel Mont-Blanc Chamonix',
            rating: '4.7 / 5',
            description: 'Historic 5-star at the foot of Mont Blanc; spa and pool',
            address: '62 allée du Majestic, 74400 Chamonix-Mont-Blanc, France',
          },
          {
            name: 'Le Hameau Albert 1er',
            rating: '4.8 / 5',
            description: 'Relais & Châteaux; gastronomic dining and alpine spa',
            address: '38 route du Bouchet, 74400 Chamonix-Mont-Blanc, France',
          },
          {
            name: 'Airelles Courchevel — Les Airelles',
            rating: '4.9 / 5',
            description: 'Palace hotel, ski-in/ski-out in Jardin Alpin (Courchevel 1850)',
            address: 'Rue du Jardin Alpin, 73120 Courchevel, France',
          },
          {
            name: 'Impérial Palace',
            rating: '4.3 / 5',
            description: 'Lakefront 4-star on Lake Annecy with spa and casino',
            address: 'Allée de l’Impérial, 74000 Annecy, France',
          },
          {
            name: 'Grand Hôtel des Alpes',
            rating: '4.8 / 5',
            description: 'Boutique 4-star in central Chamonix near the pedestrian heart',
            address: '75 rue du Docteur Paccard, 74400 Chamonix-Mont-Blanc, France',
          },
        ],
      },
      {
        title: 'Tourist events',
        items: [
          'CosmoJazz Festival (Chamonix, July) — free jazz concerts in the valley and at altitude',
          'UTMB — Ultra-Trail du Mont-Blanc (late August) — iconic trail race around the massif',
          'Mont Blanc Marathon (June) — road and trail races with mountain scenery',
          'FIS Alpine Ski World Cup stages (winter; e.g. Val d’Isère, Courchevel) — World Cup racing',
          'Musilac Mont Blanc (summer) — pop and rock festival in the Chamonix valley',
        ],
      },
      {
        title: 'Sightseeing in the Alps',
        items: [
          'Aiguille du Midi cable car and “Step into the Void” glass platform',
          'Mer de Glace and Montenvers train (Chamonix)',
          'Lake Annecy, its old town, and surrounding bike paths',
          'Mont Blanc viewpoints, glaciers, and alpine valleys',
          'Vanoise and Écrins national parks — wildlife and high-mountain trails',
          'World-class ski areas: Chamonix, Val d’Isère, Courchevel; summer hiking and biking',
          'Thermal towns: Évian-les-Bains, Brides-les-Bains',
        ],
      },
      {
        title: 'Restaurants',
        type: 'venues',
        venues: [
          {
            name: 'Le Hameau Albert 1er — La Maison Carrier & Albert 1er',
            description: 'Savoyard bistro and Michelin-starred gastronomic restaurant (same domain)',
            address: '38 route du Bouchet, 74400 Chamonix-Mont-Blanc, France',
          },
          {
            name: 'Le Matafan',
            description: 'Refined bistro near the Aiguille du Midi lift',
            address: '22 avenue de l’Aiguille du Midi, 74400 Chamonix-Mont-Blanc, France',
          },
          {
            name: 'Auberge du Père Bise — Jean Sulpice',
            description: 'Two-Michelin-star hotel-restaurant on Lake Annecy (Talloires)',
            address: '303 route du Port, 74290 Talloires-Montmin, France',
          },
        ],
      },
    ],
  },
  {
    id: 'normandie',
    title: 'La Normandie',
    subtitle: 'Mont-Saint-Michel, D-Day coast, Deauville, and cider country',
    banner: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/0d/Mont_St_Michel_at_sunrise.jpg/1280px-Mont_St_Michel_at_sunrise.jpg',
      alt: 'Mont-Saint-Michel at sunrise reflected in the bay',
      credit: 'Wikimedia Commons — CC BY-SA',
    },
    gallery: [
      {
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Cliffs_etretat.jpg?width=1024',
        alt: 'Falaise d’Aval and the iconic Aiguille at Étretat',
        caption: 'Cliffs of Étretat',
      },
    ],
    groups: [
      {
        title: 'Places to stay',
        type: 'venues',
        venues: [
          {
            name: 'Les Terrasses Poulard',
            rating: '4.0 / 5',
            description: 'On the rock of Mont-Saint-Michel, near the abbey',
            address: 'Grande Rue, 50170 Le Mont-Saint-Michel, France',
          },
          {
            name: 'Hôtel Barrière Le Normandy',
            rating: '4.5 / 5',
            description: '5-star half-timber style steps from Deauville’s boardwalk',
            address: '38 rue Jean Mermoz, 14800 Deauville, France',
          },
          {
            name: 'Château La Chenevière',
            rating: '4.8 / 5',
            description: 'Relais & Châteaux manor between Bayeux and the D-Day landing beaches',
            address: '17 Rue de l’Église, 14400 Commes, France',
          },
          {
            name: 'Hôtel Villa Lara',
            rating: '4.9 / 5',
            description: 'Boutique 5-star near Bayeux cathedral',
            address: '6 Rue Saint-Jean, 14400 Bayeux, France',
          },
        ],
      },
      {
        title: 'Tourist events',
        items: [
          'Rouen Armada — one of the world’s largest tall-ship gatherings on the Seine (typically June; next edition announced on the official programme)',
          'D-Day Festival Normandy (June) — commemorations, parades, and historical tours along the landing beaches',
          'Deauville American Film Festival (September) — cinema and red carpets on the Planches',
          'Jazz sous les Pommiers (Coutances, spring) — major French jazz festival',
          'Granville Carnival (February–March) — one of Normandy’s largest carnivals',
        ],
      },
      {
        title: 'Sightseeing in Normandy',
        items: [
          'Abbey and bay of Mont-Saint-Michel — UNESCO World Heritage',
          'D-Day beaches, museums, and cemeteries (Omaha, Utah, Colleville-sur-Mer)',
          'Cliffs of Étretat and the Alabaster Coast',
          'Rouen — cathedral, Old Market square, half-timbered streets',
          'Honfleur — Vieux Bassin, Sainte-Catherine church',
          'Historic towns: Bayeux (tapestry), Caen (abbeys), seaside Cabourg and Trouville',
        ],
      },
      {
        title: 'Restaurants',
        type: 'venues',
        venues: [
          {
            name: 'Restaurant La Couronne',
            description: 'Historic inn on Rouen’s Old Market square (famously one of France’s oldest restaurants)',
            address: '31 Place du Vieux Marché, 76000 Rouen, France',
          },
          {
            name: 'Ferme Saint-Siméon — Restaurant Gastronomique',
            description: 'Country-house dining and rooms near Honfleur (Impressionist heritage)',
            address: '20 Route Adolphe Marais, 14600 Honfleur, France',
          },
          {
            name: 'Le Bistrot du Port — Pierre Caillet',
            description: 'Harbour seafood in Honfleur',
            address: '17 Quai Saint-Étienne, 14600 Honfleur, France',
          },
          {
            name: 'Les Voyageurs',
            description: 'Normandy terroir near Mont-Saint-Michel',
            address: '2 Route de la Rive, 50170 Beauvoir, France',
          },
        ],
      },
    ],
  },
  {
    id: 'saint-martin',
    title: 'Saint-Martin',
    subtitle: 'French side — beaches, Grand Case, and Caribbean flair',
    banner: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/9/9d/Orient_Bay%2C_SXM_island_in_the_Caribbean.JPG/1280px-Orient_Bay%2C_SXM_island_in_the_Caribbean.JPG',
      alt: 'Orient Bay (Baie Orientale) on the French side of Saint-Martin',
      credit: 'Wikimedia Commons — CC BY-SA',
    },
    groups: [
      {
        title: 'Places to stay',
        type: 'venues',
        venues: [
          {
            name: 'La Samanna, A Belmond Hotel',
            rating: '4.7 / 5',
            description: 'Resort on Baie Longue (Terres Basses); spa and fine dining',
            address: 'Baie Longue, Terres Basses, 97064 Saint-Martin, French West Indies',
          },
          {
            name: 'Hôtel L’Esplanade',
            rating: '4.5 / 5',
            description: 'Boutique hotel above Grand Case with sea views',
            address: '83 Boulevard de Grand Case, 97150 Saint-Martin, French West Indies',
          },
          {
            name: 'Hotel La Plantation',
            rating: '4.3 / 5',
            description: '4-star resort near Orient Bay beach',
            address: 'C5 Orient Bay, 97150 Saint-Martin, French West Indies',
          },
        ],
      },
      {
        title: 'Tourist events',
        items: [
          'Carnaval de Saint-Martin (February–March) — parades and music centred on Marigot (French side)',
          'SXM Festival (March) — electronic music across beach and nature venues',
          'Les Mardis de Grand Case (“Harmony Nights”) — Tuesday street fair with food and crafts (seasonal)',
          'Festival de la Gastronomie (November) — culinary festival promoted by the Saint-Martin tourist office',
          'St. Maarten Carnival (April–May, Dutch side) — large jump-up parades in Philipsburg (easy day trip)',
        ],
      },
      {
        title: 'Sightseeing in Saint-Martin',
        items: [
          'Maho Beach — watch aircraft approach Princess Juliana Airport',
          'Orient Bay — white-sand beach and water sports',
          'Fort Louis (Marigot) — views over the lagoon',
          'Loterie Farm — rainforest trails and zip lines between the peaks',
          'Pinel Island and Tintamarre — day trips for snorkeling and quiet beaches',
          'Grand Case — “gourmet capital” strip of restaurants on the French side',
        ],
      },
      {
        title: 'Restaurants',
        type: 'venues',
        venues: [
          {
            name: 'Rainbow Café',
            description: 'Beachfront dining on Grand Case bay',
            address: '176 Boulevard de Grand Case, 97150 Saint-Martin, French West Indies',
          },
          {
            name: 'Le Pressoir',
            description: 'Upscale French-Caribbean cuisine in a creole house',
            address: '23 Rue de la République, 97150 Grand Case, Saint-Martin, French West Indies',
          },
          {
            name: 'La Villa',
            description: 'French gastronomy on the Grand Case strip',
            address: '93 Boulevard de Grand Case, 97150 Saint-Martin, French West Indies',
          },
          {
            name: 'L’Astrolabe',
            description: 'Fine dining at Esmeralda Resort (Orient Bay)',
            address: '44 Parc de la Baie Orientale, 97150 Saint-Martin, French West Indies',
          },
        ],
      },
    ],
  },
  {
    id: 'aquitaine',
    title: "L'Aquitaine",
    subtitle: 'Bordeaux, Biarritz, Arcachon — wine, ocean, and Basque country',
    banner: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/b/bf/Place_de_la_Bourse_%28Bordeaux%29.jpg/1280px-Place_de_la_Bourse_%28Bordeaux%29.jpg',
      alt: 'Place de la Bourse in Bordeaux with the Miroir d’eau',
      credit: 'Wikimedia Commons — CC BY-SA',
    },
    gallery: [
      {
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Sommet_de_la_Dune_du_Pilat.jpg?width=1280',
        alt: 'View from the top of the Dune du Pilat',
        caption: 'Dune du Pilat',
      },
    ],
    groups: [
      {
        title: 'Places to stay',
        type: 'venues',
        venues: [
          {
            name: 'InterContinental Bordeaux — Le Grand Hôtel',
            rating: '4.5 / 5',
            description: 'Palace hotel on Place de la Comédie; Gordon Ramsay two-Michelin-star restaurant',
            address: '2 Place de la Comédie, 33000 Bordeaux, France',
          },
          {
            name: 'Grand Hôtel Français',
            rating: '4.5 / 5',
            description: '3-star boutique hotel near the Golden Triangle',
            address: '12 rue du Temple, 33000 Bordeaux, France',
          },
          {
            name: 'ibis budget Bordeaux Centre Gare Saint-Jean',
            rating: '4.0 / 5',
            description: 'Budget option by the Saint-Jean station',
            address: '60 rue Eugène Leroy, 33800 Bordeaux, France',
          },
          {
            name: 'Hôtel du Palais Biarritz',
            rating: '4.5 / 5',
            description: 'Seafront palace (Hyatt Unbound); former imperial residence of Napoleon III',
            address: '1 Avenue de l’Impératrice, 64200 Biarritz, France',
          },
          {
            name: 'Ha(a)ïtza',
            rating: '4.7 / 5',
            description: 'Design hotel at the foot of the Dune du Pilat',
            address: '1 Place des Marins de la Pinède, 33115 Pyla-sur-Mer, France',
          },
        ],
      },
      {
        title: 'Tourist events',
        items: [
          'Bordeaux Wine Festival (Bordeaux Fête le Vin) — tastings and events along the Garonne quays (check biennial dates on the official site)',
          'Fêtes de Bayonne (late July) — one of France’s largest street festivals',
          'Roxy Pro / international surf contests — Biarritz and Southwest beaches (summer)',
          'Francofolies La Rochelle (July) — major French-language music festival (Nouvelle-Aquitaine)',
          'Salon international de la gastronomie — periodic gourmet fairs in Bordeaux and the region',
        ],
      },
      {
        title: 'Sightseeing in Aquitaine & Nouvelle-Aquitaine',
        items: [
          'Bordeaux UNESCO centre — Place de la Bourse, Miroir d’eau, stone quays',
          'La Cité du Vin — wine culture museum',
          'Saint-Émilion and Médoc wine routes',
          'Arcachon Bay, oyster villages (Cap Ferret), and Dune du Pilat',
          'Biarritz — Grande Plage, Rocher de la Vierge, lighthouse',
          'Périgord — Sarlat, Lascaux caves (Vézère valley)',
        ],
      },
      {
        title: 'Restaurants',
        type: 'venues',
        venues: [
          {
            name: 'Le Pressoir d’Argent Gordon Ramsay',
            description: 'Two Michelin stars inside InterContinental Bordeaux',
            address: '2 Place de la Comédie, 33000 Bordeaux, France',
          },
          {
            name: 'La Tupina',
            description: 'Southwest cooking and wood-fire kitchen (Capucins district)',
            address: '6 rue Porte de la Monnaie, 33800 Bordeaux, France',
          },
          {
            name: 'L’Auberge Basque',
            description: 'Basque country inn between mountains and ocean',
            address: '1 Rue de la Gare, 64210 Guéthary, France',
          },
          {
            name: 'L’Impertinent',
            description: 'Creative cuisine — Michelin Guide listed',
            address: '5 rue d’Alsace, 64200 Biarritz, France',
          },
        ],
      },
    ],
  },
  {
    id: 'tahiti',
    title: 'Tahiti',
    subtitle: 'French Polynesia — lagoons, culture, and events',
    banner: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/2/2c/Bora_Bora.jpg',
      alt: 'Aerial view of Bora Bora and its turquoise lagoon, French Polynesia',
      credit: 'Wikimedia Commons — Julius Silver, CC BY-SA',
    },
    groups: [
      {
        title: 'Hotels',
        type: 'venues',
        venues: [
          {
            name: 'InterContinental Tahiti Resort and Spa',
            rating: '4.4 / 5',
            description: 'Beachfront resort with lagoon views',
            address: 'PK7, Fa’a’ā 98702, French Polynesia',
          },
          {
            name: 'Hilton Hotel Tahiti',
            rating: '4.2 / 5',
            description: 'Waterfront in Papeete with easy access to shops and restaurants',
            address: 'Auae Faaa, Papeete 98713, French Polynesia',
          },
          {
            name: 'Le Tahiti by Pearl Resorts',
            rating: '4.1 / 5',
            description: 'On black-sand beach near Papeete',
            address: 'Lafayette Beach PK7, Arue, French Polynesia',
          },
          {
            name: 'Boutique Hotel Kon Tiki Tahiti',
            rating: '4.1 / 5',
            address: '23 Bd de la Reine Pomare IV, Papeete 98714, French Polynesia',
          },
          {
            name: 'Hotel Reva Tahiti',
            rating: '4.9 / 5',
            address: 'BP 460, Papeete 98713, French Polynesia',
          },
        ],
      },
      {
        title: 'Tourist events',
        items: [
          'Heiva i Tahiti in July — cultural festival with traditional dance, music, and sports; a must-see for Polynesian heritage',
          'Tahiti Pearl Regatta — sailing event with international crews and races around the island',
          'Fête de la Musique — free music performances celebrating global music day',
          'Marathon of Tahiti — scenic runs along the coast',
          'Tiare Tahiti Festival — flower festival celebrating Tahitian flora and traditional customs',
        ],
      },
      {
        title: 'Sightseeing in Tahiti',
        items: [
          'Museum of Tahiti and the Islands',
          'Cascade de Faarumai',
          'Pape Ana’ana waterfall',
          'Papeete Market',
          'Arahurahu Marae',
          'Snorkeling on the island of Tahiti',
        ],
      },
      {
        title: 'Restaurants',
        type: 'venues',
        venues: [
          { name: 'L’A La Bouche', address: 'BP 343, Papeete 98713, French Polynesia' },
          { name: 'Maru Maru', address: 'Rue du 5 Mars 1797, Papeete 98714, Tahiti' },
          { name: 'Le Raina', address: 'Papeete 98713, French Polynesia' },
          { name: 'Le Sully', address: 'Papeete 98714, French Polynesia' },
          { name: 'Brasserie des Remparts Tahiti', address: 'Papeete 98714, French Polynesia' },
          { name: 'Gobie', address: '609 Rue Émile Martin, Papeete 98714, French Polynesia' },
        ],
      },
    ],
  },
  {
    id: 'bretagne',
    title: 'La Bretagne',
    subtitle: 'Coasts, retreats, and Celtic festivals',
    banner: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/7/75/Remparts_-_porte_Saint-Vincent_%28architecture%29.jpg/1280px-Remparts_-_porte_Saint-Vincent_%28architecture%29.jpg',
      alt: 'Ramparts and Porte Saint-Vincent at Saint-Malo, Brittany',
      credit: 'Wikimedia Commons — CC BY-SA',
    },
    groups: [
      {
        title: 'Places to stay — featured',
        type: 'venues',
        venues: [
          {
            name: 'Domaine de Rochevilaine',
            rating: '4.7 / 5',
            description: 'Michelin-level cuisine',
            address: 'Relais et Châteaux, Pointe de Pen Lan, 56190 Billiers, France',
          },
          {
            name: 'L’Agapa Hotel',
            rating: '4.7 / 5',
            address: '12 Rue des Bons Enfants, 22700 Perros-Guirec, France',
          },
          {
            name: 'Castelbrac Hotel and Spa',
            description: 'Luxury boutique in Dinard',
            address: '17 Av. George V, 35800 Dinard, France',
          },
          {
            name: 'Le Grand Hotel Des Thermes',
            description: 'Seafront hotel in Saint-Malo',
            address: 'Grande Plage du Sillon, 100 Bd Hébert, 35400 Saint-Malo, France',
          },
        ],
      },
      {
        title: 'Coastal',
        type: 'venues',
        venues: [
          {
            name: 'Saint Barbe Hotel',
            rating: '4.5 / 5',
            description: 'Western Brittany',
            address: 'Pointe Sainte Barbe, 29217 Le Conquet, France',
          },
          {
            name: 'Grand Hotel Des Bains',
            address: '15 Rue de l’Église, 29241 Locquirec, France',
          },
        ],
      },
      {
        title: 'Retreats',
        type: 'venues',
        venues: [
          {
            name: 'Manoir Du Moustroir',
            address: '156 Rte de Concarneau, 29170 Saint-Évarzec, France',
          },
          {
            name: 'Chateau Les Garennes Hotel and Spa',
            address: 'Bénodet, Les Garennes Lieu-dit, 29950 Clohars-Fouesnant, France',
          },
          {
            name: 'L’EssenCiel',
            address: 'Domaine du Château des Pères, 35150 Piré-Chancé, France',
          },
        ],
      },
      {
        title: 'Tourist events',
        items: [
          'Festival Interceltique de Lorient — largest Celtic cultural festival in the world',
          'Festival du chant de marin — maritime and music festival in Paimpol',
          'Festival des filets bleus — honoring fishing traditions',
          'Festival de Cornouaille — Breton culture in Quimper',
          'Festival du roi Arthur — culture and music in Bréal-sous-Montfort (Arthurian legend)',
          'Étonnants Voyageurs — international film and literature festival',
        ],
      },
    ],
  },
  {
    id: 'provence',
    title: 'La Provence',
    subtitle: 'Villages, lavender, and the Mediterranean',
    banner: {
      src: 'https://upload.wikimedia.org/wikipedia/commons/thumb/8/84/Coucher-de-soleil-plateau-Valensole-Provence-France.jpg/1280px-Coucher-de-soleil-plateau-Valensole-Provence-France.jpg',
      alt: 'Sunset over a lavender field on the Valensole plateau, Provence',
      credit: 'Wikimedia Commons — CC0',
    },
    gallery: [
      {
        src: 'https://commons.wikimedia.org/wiki/Special:FilePath/Avignon_France_Palace_of_the_Popes_-_Palais_des_Papes.jpg?width=1280',
        alt: 'Palais des Papes in Avignon, Provence',
        caption: 'Palais des Papes, Avignon',
      },
    ],
    groups: [
      {
        title: 'Places to stay',
        type: 'venues',
        venues: [
          {
            name: 'Hotel Crillon le Brave',
            rating: '4.6 / 5',
            description: 'Luxury hilltop hotel with panoramic views of Mont Ventoux',
            address: 'Place de l’Église, 84410 Crillon-le-Brave, France',
          },
          {
            name: 'La Bastide de Gordes',
            rating: '4.7 / 5',
            description: '5-star palace hotel overlooking one of Provence’s most beautiful villages',
            address: 'Rue de la Combe, 84220 Gordes, France',
          },
          {
            name: 'Coquillade Provence Resort & Spa',
            rating: '4.8 / 5',
            description: 'Wine estate resort with spa and cycling trails',
            address: 'Hameau Le Perrotet, 84400 Gargas, France',
          },
          {
            name: 'Hotel Le Pigonnet',
            rating: '4.5 / 5',
            description: 'Elegant 18th-century mansion with gardens',
            address: '5 Av. du Pigonnet, 13090 Aix-en-Provence, France',
          },
          {
            name: 'Villa Gallici',
            rating: '4.7 / 5',
            description: 'Luxury boutique hotel with Roman-style gardens',
            address: '18 Av. de la Violette, 13100 Aix-en-Provence, France',
          },
        ],
      },
      {
        title: 'Tourist events',
        items: [
          'Festival d’Avignon (July) — one of the world’s most famous theater festivals',
          'Fête de la Lavande (summer) — lavender harvest with markets, parades, and distillation demos',
          'Rencontres d’Arles (July–September) — international photography in historic venues',
          'Feria d’Arles — Camargue traditions, music, and street celebrations',
          'Marseille Jazz des Cinq Continents (July) — major jazz festival with global artists',
        ],
      },
      {
        title: 'Sightseeing in Provence',
        items: [
          'Palais des Papes — massive Gothic palace, UNESCO World Heritage',
          'Gorges du Verdon — turquoise waters, hiking and kayaking',
          'Lavender fields of Valensole — iconic purple landscapes (best in summer)',
          'Calanques National Park — coastal cliffs, hidden coves, clear water',
          'Pont du Gard — ancient Roman aqueduct',
          'Roussillon Ochre Trail — red and orange rock formations',
        ],
      },
      {
        title: 'Restaurants',
        type: 'venues',
        venues: [
          { name: 'L’Oustau de Baumanière', address: 'Mas de Baumanière, 13520 Les Baux-de-Provence, France' },
          { name: 'La Table de l’Orangerie', address: 'Hameau Le Perrotet, 84400 Gargas, France' },
          { name: 'Le Formal', address: '32 Rue Espariat, 13100 Aix-en-Provence, France' },
          { name: 'Chez Etienne', address: '43 Rue de Lorette, 13002 Marseille, France' },
          { name: 'La Chassagnette', address: 'Mas de la Chassagnette, 13200 Arles, France' },
          { name: 'Le Bistrot du Paradou', address: '57 Av. de la Vallée des Baux, 13520 Paradou, France' },
        ],
      },
    ],
  },
];
