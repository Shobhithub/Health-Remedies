
import { Ailment, Category } from './types';

export const CATEGORIES: Category[] = [
  { id: 'digestive', name: 'Digestive Health', icon: '🍃', description: 'Remedies for stomach, digestion, and gut health.' },
  { id: 'skin', name: 'Skin Care', icon: '✨', description: 'Natural treatments for acne, eczema, and more.' },
  { id: 'respiratory', name: 'Cold & Respiratory', icon: '🌬️', description: 'Soothing solutions for coughs, colds, and flu.' },
  { id: 'pain', name: 'Pain Relief', icon: '🌿', description: 'Natural methods for managing headaches and muscle pain.' },
  { id: 'mental', name: 'Mental Wellness', icon: '🧠', description: 'Herbs and habits for stress and sleep.' },
  { id: 'general', name: 'General Wellness', icon: '🍎', description: 'Everyday health concerns and vitality.' },
];

export const AILMENTS: Ailment[] = [
  // --- SKIN (11) ---
  {
    id: 'acne',
    name: 'Acne',
    category: 'skin',
    shortDescription: 'Clogged hair follicles leading to pimples and inflammation.',
    symptoms: ['Whiteheads', 'Blackheads', 'Pimples', 'Cysts'],
    causes: ['Excess oil', 'Bacteria', 'Hormonal changes'],
    remedies: [
      { title: 'Honey-Cinnamon Paste', description: 'Antimicrobial mask.', instructions: ['Mix 2tbsp honey, 1tsp cinnamon.', 'Apply for 15 min.', 'Rinse with warm water.'] },
      { title: 'Tea Tree Spot Treatment', description: 'Natural antiseptic.', instructions: ['Dilute 1 part tea tree oil with 9 parts water.', 'Apply to spots with a swab.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1616394584738-fc6e612e71b9?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'eczema',
    name: 'Eczema',
    category: 'skin',
    shortDescription: 'Dry, itchy, and inflamed patches of skin.',
    symptoms: ['Severe itching', 'Red patches', 'Dry, cracked skin'],
    causes: ['Genetics', 'Irritants', 'Allergies'],
    remedies: [
      { title: 'Coconut Oil Moisturizer', description: 'Deep hydration.', instructions: ['Apply virgin coconut oil to damp skin.', 'Massage gently twice daily.'] },
      { title: 'Colloidal Oatmeal Bath', description: 'Soothes inflammation.', instructions: ['Add finely ground oats to lukewarm bath.', 'Soak for 15 minutes.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sunburn',
    name: 'Sunburn',
    category: 'skin',
    shortDescription: 'Skin damage caused by excessive UV radiation.',
    symptoms: ['Red, hot skin', 'Pain', 'Peeling', 'Blisters'],
    causes: ['UV exposure', 'Lack of protection'],
    remedies: [
      { title: 'Aloe Vera Gel', description: 'Instant cooling.', instructions: ['Apply pure aloe gel directly.', 'Repeat every 2 hours.'] },
      { title: 'Cold Milk Compress', description: 'Protein-based soothing.', instructions: ['Soak a cloth in cold milk.', 'Apply to burned area for 10 min.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1520333789090-1afc82db536a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'dandruff',
    name: 'Dandruff',
    category: 'skin',
    shortDescription: 'Flaking of the scalp skin.',
    symptoms: ['White flakes', 'Itchy scalp'],
    causes: ['Dry skin', 'Fungal growth', 'Sensitivity'],
    remedies: [
      { title: 'Apple Cider Vinegar Rinse', description: 'pH balancing.', instructions: ['Mix 1/4 cup ACV with 1/4 cup water.', 'Pour on scalp, let sit for 15 min.', 'Rinse thoroughly.'] },
      { title: 'Baking Soda Scrub', description: 'Exfoliates dead skin.', instructions: ['Wet hair, rub baking soda into scalp.', 'Rinse without shampooing.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'canker-sores',
    name: 'Canker Sores',
    category: 'skin',
    shortDescription: 'Small, shallow lesions that develop on the soft tissues in your mouth.',
    symptoms: ['Painful ulcers', 'Stinging sensation'],
    causes: ['Mouth injury', 'Stress', 'Acidic foods'],
    remedies: [
      { title: 'Salt Water Rinse', description: 'Natural disinfectant.', instructions: ['Mix 1 tsp salt in 1/2 cup warm water.', 'Swish for 30 seconds and spit.'] },
      { title: 'Honey Application', description: 'Healing coating.', instructions: ['Dab a small amount of honey directly on the sore.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'athlete-foot',
    name: 'Athletes Foot',
    category: 'skin',
    shortDescription: 'Fungal infection between the toes.',
    symptoms: ['Itching', 'Stinging', 'Cracked skin'],
    causes: ['Fungi (Tinea)', 'Moisture'],
    remedies: [
      { title: 'Tea Tree Oil Soak', description: 'Antifungal power.', instructions: ['Add 10 drops of tea tree oil to a foot basin.', 'Soak feet for 15 minutes.'] },
      { title: 'Garlic Rub', description: 'Strong natural antifungal.', instructions: ['Crush garlic cloves and rub on affected area.', 'Leave for 30 minutes.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'insect-bites',
    name: 'Insect Bites',
    category: 'skin',
    shortDescription: 'Localized skin reaction to bites or stings.',
    symptoms: ['Redness', 'Swelling', 'Itching'],
    causes: ['Mosquitoes', 'Bees', 'Spiders'],
    remedies: [
      { title: 'Witch Hazel', description: 'Anti-inflammatory.', instructions: ['Apply witch hazel to a cotton ball.', 'Dab on the bite several times a day.'] },
      { title: 'Baking Soda Paste', description: 'Neutralizes acidity.', instructions: ['Mix baking soda and water.', 'Apply to bite to stop itching.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'psoriasis',
    name: 'Psoriasis',
    category: 'skin',
    shortDescription: 'Autoimmune condition causing rapid skin cell buildup.',
    symptoms: ['Silvery scales', 'Red patches', 'Itching'],
    causes: ['Immune system', 'Triggers (Stress)'],
    remedies: [
      { title: 'Epsom Salt Soak', description: 'Reduces scaling.', instructions: ['Add 2 cups Epsom salt to bath.', 'Soak for 15 minutes.'] },
      { title: 'Turmeric Supplementation', description: 'Anti-inflammatory.', instructions: ['Add turmeric to meals or take capsules (consult doctor).'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512413316925-fd47914c9c12?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'heat-rash',
    name: 'Heat Rash',
    category: 'skin',
    shortDescription: 'Clogged sweat ducts causing bumps.',
    symptoms: ['Prickly sensation', 'Red bumps'],
    causes: ['Hot weather', 'Excessive sweating'],
    remedies: [
      { title: 'Cold Compress', description: 'Cooling relief.', instructions: ['Apply ice pack wrapped in a towel for 10 min.'] },
      { title: 'Cornstarch Powder', description: 'Moisture absorption.', instructions: ['Dust area with cornstarch to keep it dry.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1540555700478-4be289fbecee?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'dry-skin',
    name: 'Dry Skin',
    category: 'skin',
    shortDescription: 'Lack of moisture in the epidermis.',
    symptoms: ['Flakiness', 'Tightness', 'Ashen color'],
    causes: ['Low humidity', 'Hot showers', 'Aging'],
    remedies: [
      { title: 'Olive Oil Seal', description: 'Moisture barrier.', instructions: ['Apply a thin layer of olive oil after bathing.'] },
      { title: 'Honey Mask', description: 'Natural humectant.', instructions: ['Massage honey onto skin, leave for 10 min.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bruises',
    name: 'Bruises',
    category: 'skin',
    shortDescription: 'Blood trapped under the skin surface.',
    symptoms: ['Discoloration', 'Tenderness'],
    causes: ['Impact injury', 'Weak capillaries'],
    remedies: [
      { title: 'Arnica Gel', description: 'Natural recovery.', instructions: ['Apply arnica gel topically twice daily.'] },
      { title: 'Pineapple (Bromelain)', description: 'Enzymatic healing.', instructions: ['Eat fresh pineapple or take bromelain.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=800'
  },

  // --- DIGESTIVE (10) ---
  {
    id: 'acid-reflux',
    name: 'Acid Reflux',
    category: 'digestive',
    shortDescription: 'Stomach acid flowing back into the esophagus.',
    symptoms: ['Heartburn', 'Bitter taste', 'Chest pain'],
    causes: ['Hiatal hernia', 'Certain foods', 'Lying down after eating'],
    remedies: [
      { title: 'Ginger Tea', description: 'Natural digestive aid.', instructions: ['Steep fresh ginger in hot water for 5 min.'] },
      { title: 'Chewing Gum', description: 'Saliva neutralizes acid.', instructions: ['Chew sugar-free gum for 30 min after meals.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1519708227418-c8fd9a32b7a2?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'constipation',
    name: 'Constipation',
    category: 'digestive',
    shortDescription: 'Infrequent bowel movements or difficulty passing stools.',
    symptoms: ['Fewer than 3 movements/week', 'Hard stools', 'Straining'],
    causes: ['Low fiber', 'Dehydration', 'Sedentary life'],
    remedies: [
      { title: 'High-Fiber Prunes', description: 'Natural laxative.', instructions: ['Eat 5-6 prunes daily until regular.'] },
      { title: 'Castor Oil', description: 'Stimulant laxative.', instructions: ['Take 1 tsp on empty stomach (consult doctor).'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'diarrhea',
    name: 'Diarrhea',
    category: 'digestive',
    shortDescription: 'Loose, watery stools multiple times a day.',
    symptoms: ['Urgency', 'Abdominal cramps', 'Nausea'],
    causes: ['Infections', 'Food intolerance', 'Medication'],
    remedies: [
      { title: 'BRAT Diet', description: 'Binding foods.', instructions: ['Eat Bananas, Rice, Applesauce, and Toast.'] },
      { title: 'Rice Water', description: 'Hydrating and soothing.', instructions: ['Boil rice in water, strain, and drink the liquid.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1464306208223-e0b4495a5553?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bloating',
    name: 'Bloating',
    category: 'digestive',
    shortDescription: 'Feeling of fullness or tightness in the abdomen.',
    symptoms: ['Swollen belly', 'Gas', 'Rumbling'],
    causes: ['Eating too fast', 'Gas-forming foods', 'IBS'],
    remedies: [
      { title: 'Peppermint Tea', description: 'Antispasmodic.', instructions: ['Drink a cup of peppermint tea after meals.'] },
      { title: 'Fennel Seeds', description: 'Expels gas.', instructions: ['Chew 1 tsp of fennel seeds or steep as tea.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'indigestion',
    name: 'Indigestion',
    category: 'digestive',
    shortDescription: 'Discomfort in the upper abdomen after eating.',
    symptoms: ['Burning feeling', 'Early fullness', 'Nausea'],
    causes: ['Overeating', 'Spicy foods', 'Smoking'],
    remedies: [
      { title: 'Baking Soda Water', description: 'Antacid substitute.', instructions: ['Mix 1/4 tsp baking soda in a glass of water.'] },
      { title: 'Lemon Water', description: 'Stimulates bile.', instructions: ['Drink warm water with half a lemon before meals.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'nausea',
    name: 'Nausea',
    category: 'digestive',
    shortDescription: 'Inclination to vomit.',
    symptoms: ['Dizziness', 'Stomach churning'],
    causes: ['Pregnancy', 'Stress', 'Motion sickness'],
    remedies: [
      { title: 'Ginger Chews', description: 'Anti-nausea agent.', instructions: ['Chew fresh ginger or ginger candies.'] },
      { title: 'Acupressure (P6)', description: 'Pressure point therapy.', instructions: ['Apply pressure 3 finger-widths above wrist crease.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ibs',
    name: 'IBS',
    category: 'digestive',
    shortDescription: 'Chronic condition affecting the large intestine.',
    symptoms: ['Cramping', 'Bloating', 'Alternating diarrhea/constipation'],
    causes: ['Gut-brain axis', 'Sensitive gut'],
    remedies: [
      { title: 'Low FODMAP Diet', description: 'Eliminating triggers.', instructions: ['Consult a dietician to identify trigger foods.'] },
      { title: 'Probiotics', description: 'Healthy gut flora.', instructions: ['Consume yogurt or kefir with live cultures daily.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'flatulence',
    name: 'Flatulence',
    category: 'digestive',
    shortDescription: 'Excessive intestinal gas.',
    symptoms: ['Passing gas', 'Abdominal pain'],
    causes: ['Swallowing air', 'Beans/Cabbage'],
    remedies: [
      { title: 'Activated Charcoal', description: 'Absorbs gas molecules.', instructions: ['Take as directed on packaging (not for daily use).'] },
      { title: 'Ginger-Lemon Water', description: 'Improves digestion.', instructions: ['Sip throughout the day.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'motion-sickness',
    name: 'Motion Sickness',
    category: 'digestive',
    shortDescription: 'Nausea caused by conflicting sensory inputs.',
    symptoms: ['Vomiting', 'Sweating', 'Pallor'],
    causes: ['Travel by car/boat/plane'],
    remedies: [
      { title: 'Focus on Horizon', description: 'Visual stabilization.', instructions: ['Look at a fixed point in the distance.'] },
      { title: 'Peppermint Essential Oil', description: 'Olfactory relief.', instructions: ['Inhale directly from the bottle.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'food-poisoning',
    name: 'Food Poisoning',
    category: 'digestive',
    shortDescription: 'Illness from contaminated food.',
    symptoms: ['Vomiting', 'Fever', 'Abdominal pain'],
    causes: ['Bacteria', 'Viruses', 'Parasites'],
    remedies: [
      { title: 'Hydration (ORS)', description: 'Electrolyte replacement.', instructions: ['Drink oral rehydration solutions frequently.'] },
      { title: 'Ginger Honey Water', description: 'Anti-inflammatory.', instructions: ['Sip warm water with ginger and honey.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800'
  },

  // --- RESPIRATORY (9) ---
  {
    id: 'common-cold',
    name: 'Common Cold',
    category: 'respiratory',
    shortDescription: 'Viral infection of the upper respiratory tract.',
    symptoms: ['Runny nose', 'Sneezing', 'Low-grade fever'],
    causes: ['Rhinovirus', 'Weak immunity'],
    remedies: [
      { title: 'Chicken Soup', description: 'Inhibits inflammation.', instructions: ['Drink warm homemade chicken broth.'] },
      { title: 'Garlic Supplementation', description: 'Immune boosting.', instructions: ['Eat 1-2 raw cloves daily.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'flu',
    name: 'Flu',
    category: 'respiratory',
    shortDescription: 'Infectious disease caused by influenza virus.',
    symptoms: ['High fever', 'Body aches', 'Fatigue'],
    causes: ['Influenza Virus'],
    remedies: [
      { title: 'Elderberry Syrup', description: 'Shortens duration.', instructions: ['Take 1 tbsp of elderberry syrup daily.'] },
      { title: 'Complete Rest', description: 'Energy for healing.', instructions: ['Stay in bed and sleep as much as possible.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512413316925-fd47914c9c12?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sinusitis',
    name: 'Sinusitis',
    category: 'respiratory',
    shortDescription: 'Inflammation of the sinuses.',
    symptoms: ['Facial pain', 'Congestion', 'Headache'],
    causes: ['Cold', 'Allergies', 'Fungal infection'],
    remedies: [
      { title: 'Neti Pot', description: 'Nasal irrigation.', instructions: ['Use saline solution to rinse nostrils. Use sterile water.'] },
      { title: 'Warm Compress', description: 'Relieves pressure.', instructions: ['Apply warm cloth to nose and forehead.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cough',
    name: 'Cough',
    category: 'respiratory',
    shortDescription: 'Reflexive clearing of the airways.',
    symptoms: ['Tickle in throat', 'Dry or wet cough'],
    causes: ['Post-nasal drip', 'Infection', 'Irritants'],
    remedies: [
      { title: 'Honey-Lemon Mix', description: 'Throat coating.', instructions: ['Mix 2 tsp honey with warm lemon water.'] },
      { title: 'Steam Inhalation', description: 'Moistens airways.', instructions: ['Inhale steam from a bowl of hot water for 10 min.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'sore-throat',
    name: 'Sore Throat',
    category: 'respiratory',
    shortDescription: 'Throat irritation that worsens when swallowing.',
    symptoms: ['Scratchiness', 'Swollen glands'],
    causes: ['Viral/Bacterial infection'],
    remedies: [
      { title: 'Salt Water Gargle', description: 'Reduces bacteria.', instructions: ['Gargle with warm salt water every 3 hours.'] },
      { title: 'Sage Tea', description: 'Astringent and soothing.', instructions: ['Steep sage leaves in hot water and sip.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1505252585461-04db1eb84625?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bronchitis',
    name: 'Bronchitis',
    category: 'respiratory',
    shortDescription: 'Inflammation of bronchial tubes.',
    symptoms: ['Chest discomfort', 'Mucus production', 'Shortness of breath'],
    causes: ['Viruses', 'Air pollution'],
    remedies: [
      { title: 'Humidifier', description: 'Prevents dryness.', instructions: ['Run a cool-mist humidifier in the bedroom.'] },
      { title: 'Mullein Tea', description: 'Natural expectorant.', instructions: ['Steep mullein flowers in hot water.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1520333789090-1afc82db536a?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'hay-fever',
    name: 'Hay Fever',
    category: 'respiratory',
    shortDescription: 'Allergic reaction to environmental allergens.',
    symptoms: ['Watery eyes', 'Runny nose', 'Itchy throat'],
    causes: ['Pollen', 'Dust mites', 'Pet dander'],
    remedies: [
      { title: 'Local Honey', description: 'Immunotherapy concept.', instructions: ['Eat a tsp of local honey daily (pre-season).'] },
      { title: 'Quercetin Foods', description: 'Natural antihistamine.', instructions: ['Eat apples, onions, and berries.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1508747703725-719777637510?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'allergies',
    name: 'Allergies',
    category: 'respiratory',
    shortDescription: 'Immune system reaction to foreign substances.',
    symptoms: ['Rash', 'Sneezing', 'Swelling'],
    causes: ['Allergen exposure'],
    remedies: [
      { title: 'Stinging Nettle', description: 'Reduces histamine.', instructions: ['Drink nettle leaf tea twice daily.'] },
      { title: 'Saline Spray', description: 'Clears allergens.', instructions: ['Use over-the-counter saline spray regularly.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'ear-congestion',
    name: 'Ear Congestion',
    category: 'respiratory',
    shortDescription: 'Feeling of fullness in the ear.',
    symptoms: ['Muffled hearing', 'Popping sounds'],
    causes: ['Eustachian tube dysfunction', 'Fluid buildup'],
    remedies: [
      { title: 'Valsalva Maneuver', description: 'Pressure equalization.', instructions: ['Close mouth, pinch nose, exhale gently.'] },
      { title: 'Gravity Method', description: 'Fluid drainage.', instructions: ['Lie on your side with the affected ear down.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&q=80&w=800'
  },

  // --- PAIN (10) ---
  {
    id: 'headache',
    name: 'Headache',
    category: 'pain',
    shortDescription: 'General pain in the head region.',
    symptoms: ['Throbbing', 'Dull ache', 'Sensitivity'],
    causes: ['Stress', 'Dehydration', 'Eye strain'],
    remedies: [
      { title: 'Hydration', description: 'Water as medicine.', instructions: ['Drink a full glass of water immediately.'] },
      { title: 'Peppermint Oil', description: 'Tension relief.', instructions: ['Massage diluted oil onto temples.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'migraine',
    name: 'Migraine',
    category: 'pain',
    shortDescription: 'Severe, recurring throbbing headache.',
    symptoms: ['Aura', 'Nausea', 'Light sensitivity'],
    causes: ['Triggers', 'Genetics'],
    remedies: [
      { title: 'Dark Room Rest', description: 'Sensory reduction.', instructions: ['Lie down in a completely dark, quiet room.'] },
      { title: 'Feverfew', description: 'Preventative herb.', instructions: ['Drink feverfew tea regularly (consult doctor).'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512413316925-fd47914c9c12?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'arthritis',
    name: 'Arthritis',
    category: 'pain',
    shortDescription: 'Swelling and tenderness of one or more joints.',
    symptoms: ['Stiffness', 'Reduced range of motion'],
    causes: ['Wear and tear', 'Autoimmune'],
    remedies: [
      { title: 'Turmeric Milk', description: 'Anti-inflammatory.', instructions: ['Mix 1/2 tsp turmeric in warm milk.'] },
      { title: 'Warm Bath', description: 'Joint loosening.', instructions: ['Soak in warm water for 20 minutes daily.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'back-pain',
    name: 'Back Pain',
    category: 'pain',
    shortDescription: 'Discomfort in the posterior trunk.',
    symptoms: ['Muscle ache', 'Shooting pain'],
    causes: ['Poor posture', 'Lifting heavy', 'Strain'],
    remedies: [
      { title: 'Cat-Cow Stretch', description: 'Spinal mobility.', instructions: ['Perform yoga stretches gently for 5 min.'] },
      { title: 'Heat Therapy', description: 'Muscle relaxation.', instructions: ['Apply a heating pad for 15 min every 2 hours.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'muscle-cramps',
    name: 'Muscle Cramps',
    category: 'pain',
    shortDescription: 'Sudden involuntary contraction.',
    symptoms: ['Hard lump', 'Severe pain'],
    causes: ['Overuse', 'Dehydration', 'Mineral deficiency'],
    remedies: [
      { title: 'Stretch and Massage', description: 'Releases contraction.', instructions: ['Gently stretch the muscle and knead it.'] },
      { title: 'Pickle Juice', description: 'Electrolyte burst.', instructions: ['Sip small amounts to stop leg cramps.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1534067783941-51c9c23ecefd?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'menstrual-cramps',
    name: 'Menstrual Cramps',
    category: 'pain',
    shortDescription: 'Throbbing pains in the lower abdomen before/during periods.',
    symptoms: ['Abdominal ache', 'Lower back pain'],
    causes: ['Prostaglandins'],
    remedies: [
      { title: 'Heat Patch', description: 'Improves blood flow.', instructions: ['Apply heat to the lower abdomen.'] },
      { title: 'Chamomile Tea', description: 'Antispasmodic.', instructions: ['Drink warm chamomile tea to relax muscles.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1522204523234-8729aa6e3d5f?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'toothache',
    name: 'Toothache',
    category: 'pain',
    shortDescription: 'Pain in or around a tooth.',
    symptoms: ['Sharp pain', 'Swelling', 'Fever'],
    causes: ['Cavities', 'Infection', 'Gum disease'],
    remedies: [
      { title: 'Clove Oil', description: 'Natural numbing.', instructions: ['Apply a drop to a cotton ball and place on tooth.'] },
      { title: 'Salt Water Swish', description: 'Clears debris.', instructions: ['Rinse with warm salt water.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1464306208223-e0b4495a5553?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'earache',
    name: 'Earache',
    category: 'pain',
    shortDescription: 'Pain in the inner or outer ear.',
    symptoms: ['Tugging at ear', 'Hearing loss'],
    causes: ['Infection', 'Pressure change'],
    remedies: [
      { title: 'Warm Oil Drops', description: 'Soothes membrane.', instructions: ['Apply 2 drops of warm olive oil (only if eardrum is intact).'] },
      { title: 'Onion Compress', description: 'Antimicrobial warmth.', instructions: ['Warm an onion slice, wrap in cloth, and hold against ear.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'tennis-elbow',
    name: 'Tennis Elbow',
    category: 'pain',
    shortDescription: 'Inflammation of tendons on the outside of the elbow.',
    symptoms: ['Elbow pain', 'Weak grip'],
    causes: ['Repetitive motion'],
    remedies: [
      { title: 'Ice Massage', description: 'Reduces inflammation.', instructions: ['Rub ice over the painful area for 5 min.'] },
      { title: 'Eccentric Stretches', description: 'Strengthens tendon.', instructions: ['Gently flex wrist downwards with resistance.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'neck-pain',
    name: 'Neck Pain',
    category: 'pain',
    shortDescription: 'Stiffness or pain in the cervical spine.',
    symptoms: ['Limited motion', 'Headaches'],
    causes: ['Tech neck', 'Bad sleeping position'],
    remedies: [
      { title: 'Magnesium Bath', description: 'Relaxes muscles.', instructions: ['Soak in Epsom salts to absorb magnesium.'] },
      { title: 'Gentle Isometrics', description: 'Strengthens support.', instructions: ['Press hand against forehead, resist with neck.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800'
  },

  // --- MENTAL (5) ---
  {
    id: 'insomnia',
    name: 'Insomnia',
    category: 'mental',
    shortDescription: 'Persistent problems falling and staying asleep.',
    symptoms: ['Daytime tiredness', 'Irritability'],
    causes: ['Stress', 'Caffeine', 'Poor sleep hygiene'],
    remedies: [
      { title: 'Valerian Root', description: 'Natural sedative.', instructions: ['Drink valerian tea 1 hour before bed.'] },
      { title: 'Screen Detox', description: 'Melatonin support.', instructions: ['Avoid blue light for 60 min before sleep.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1464306208223-e0b4495a5553?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'anxiety',
    name: 'Anxiety',
    category: 'mental',
    shortDescription: 'Feelings of worry or fear.',
    symptoms: ['Rapid heart rate', 'Sweating', 'Restlessness'],
    causes: ['Genetics', 'Life events'],
    remedies: [
      { title: 'Lavender Aromatherapy', description: 'Calming scent.', instructions: ['Inhale lavender oil or use a diffuser.'] },
      { title: 'Box Breathing', description: 'Nervous system reset.', instructions: ['Inhale 4s, hold 4s, exhale 4s, hold 4s.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1490818387583-1baba5e638af?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'stress',
    name: 'Stress',
    category: 'mental',
    shortDescription: 'Psychological and physical tension.',
    symptoms: ['Overwhelmed feeling', 'Muscle tension'],
    causes: ['Work pressure', 'Lack of rest'],
    remedies: [
      { title: 'Ashwagandha', description: 'Adaptogen for cortisol.', instructions: ['Take ashwagandha powder in warm milk.'] },
      { title: 'Nature Walk', description: 'Grounding therapy.', instructions: ['Spend 20 minutes in a green space.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1507413245164-6160d8298b31?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'fatigue',
    name: 'Fatigue',
    category: 'mental',
    shortDescription: 'Extreme tiredness resulting from mental/physical exertion.',
    symptoms: ['Low energy', 'Brain fog'],
    causes: ['Sleep lack', 'Anemia', 'Stress'],
    remedies: [
      { title: 'Ginseng Tea', description: 'Natural energy booster.', instructions: ['Drink a cup of ginseng tea in the morning.'] },
      { title: 'Cold Shower', description: 'Circulatory jumpstart.', instructions: ['End your shower with 30 seconds of cold water.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1512413316925-fd47914c9c12?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'panic-support',
    name: 'Panic Attacks',
    category: 'mental',
    shortDescription: 'Sudden episode of intense fear.',
    symptoms: ['Shortness of breath', 'Chills', 'Nausea'],
    causes: ['Extreme anxiety triggers'],
    remedies: [
      { title: '5-4-3-2-1 Technique', description: 'Grounding exercise.', instructions: ['Name 5 things you see, 4 you feel, 3 you hear, etc.'] },
      { title: 'Splashing Cold Water', description: 'Vagus nerve reset.', instructions: ['Splash ice-cold water on your face.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1520333789090-1afc82db536a?auto=format&fit=crop&q=80&w=800'
  },

  // --- GENERAL (8) ---
  {
    id: 'fever',
    name: 'Fever',
    category: 'general',
    shortDescription: 'Temporary increase in body temperature.',
    symptoms: ['Sweating', 'Chills', 'Loss of appetite'],
    causes: ['Infection', 'Heat exhaustion'],
    remedies: [
      { title: 'Sponge Bath', description: 'Evaporative cooling.', instructions: ['Use lukewarm water to sponge the skin.'] },
      { title: 'Willow Bark Tea', description: 'Natural aspirin.', instructions: ['Steep bark in hot water and drink.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584634731339-252c581abfc5?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'uti',
    name: 'UTI',
    category: 'general',
    shortDescription: 'Infection in the urinary system.',
    symptoms: ['Burning urination', 'Cloudy urine'],
    causes: ['E. coli bacteria'],
    remedies: [
      { title: 'Cranberry Juice', description: 'Prevents bacterial adhesion.', instructions: ['Drink unsweetened pure cranberry juice.'] },
      { title: 'D-Mannose', description: 'Sugar that flushed bacteria.', instructions: ['Take as directed on supplements.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584036561566-baf8f5f1b144?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'bad-breath',
    name: 'Bad Breath',
    category: 'general',
    shortDescription: 'Unpleasant odors exhaled in breathing.',
    symptoms: ['Odor', 'Dry mouth'],
    causes: ['Poor hygiene', 'Foods', 'Tobacco'],
    remedies: [
      { title: 'Parsley Chewing', description: 'Chlorophyll deodorant.', instructions: ['Chew fresh parsley leaves after meals.'] },
      { title: 'Oil Pulling', description: 'Removes bacteria.', instructions: ['Swish coconut oil for 10 min, then spit.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1464306208223-e0b4495a5553?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'hangover',
    name: 'Hangover',
    category: 'general',
    shortDescription: 'Unpleasant symptoms following heavy drinking.',
    symptoms: ['Thirst', 'Headache', 'Vomiting'],
    causes: ['Dehydration', 'Congeners'],
    remedies: [
      { title: 'Banana Smoothie', description: 'Potassium replacement.', instructions: ['Blend bananas, honey, and yogurt.'] },
      { title: 'Coconut Water', description: 'Natural electrolytes.', instructions: ['Drink a liter throughout the morning.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1504439468489-c8920d796a29?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'hemorrhoids',
    name: 'Hemorrhoids',
    category: 'general',
    shortDescription: 'Swollen veins in the anus/lower rectum.',
    symptoms: ['Discomfort', 'Bleeding'],
    causes: ['Straining', 'Pregnancy'],
    remedies: [
      { title: 'Sitz Bath', description: 'Localized soothing.', instructions: ['Sit in 3 inches of warm water for 15 min.'] },
      { title: 'Witch Hazel Pads', description: 'Astringent relief.', instructions: ['Apply witch hazel with a cotton pad.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584362917165-526a968579e8?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'brittle-nails',
    name: 'Brittle Nails',
    category: 'general',
    shortDescription: 'Weak, easily splitting fingernails.',
    symptoms: ['Splitting', 'Slow growth'],
    causes: ['Biotin deficiency', 'Water exposure'],
    remedies: [
      { title: 'Biotin Supplement', description: 'Keratin support.', instructions: ['Take biotin daily (consult doctor).'] },
      { title: 'Lemon-Olive Oil Soak', description: 'Strengthening.', instructions: ['Soak nails in warm mix for 10 min.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1596178065887-1198b6148b2b?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'morning-sickness',
    name: 'Morning Sickness',
    category: 'general',
    shortDescription: 'Nausea during pregnancy.',
    symptoms: ['Vomiting', 'Food aversions'],
    causes: ['Hormonal surges'],
    remedies: [
      { title: 'Vitamin B6', description: 'Nausea management.', instructions: ['Take as directed by your obstetrician.'] },
      { title: 'Saltine Crackers', description: 'Absorbs acid.', instructions: ['Eat 2-3 crackers before getting out of bed.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1552693673-1bf958298935?auto=format&fit=crop&q=80&w=800'
  },
  {
    id: 'cold-sores',
    name: 'Cold Sores',
    category: 'general',
    shortDescription: 'Blisters around the mouth.',
    symptoms: ['Tingling', 'Fluid-filled bumps'],
    causes: ['Herpes Simplex Virus'],
    remedies: [
      { title: 'Lysine Supplement', description: 'Viral inhibitor.', instructions: ['Take L-lysine at first sign of tingling.'] },
      { title: 'Lemon Balm Oil', description: 'Antiviral topical.', instructions: ['Apply to the sore 3-4 times a day.'] }
    ],
    imageUrl: 'https://images.unsplash.com/photo-1584017911766-d451b3d0e843?auto=format&fit=crop&q=80&w=800'
  }
];
