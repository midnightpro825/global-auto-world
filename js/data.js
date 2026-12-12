const products = [
  // --- BRAKES ---
  { id: 1, category: "Brakes", name: "Brembo Ceramic Front Pads", price: 650, short: "Ultra-premium ceramic braking for maximum stopping power.", specs: ["Material: Ceramic", "Low dust emission", "Warranty: 24 months"] },
  { id: 2, category: "Brakes", name: "Bosch QuietCast Brake Disc", price: 850, short: "Precision-balanced brake rotor for smooth, quiet stops.", specs: ["Type: Vented Rotor", "Rust-protective coating", "Warranty: 12 months"] },
  { id: 3, category: "Brakes", name: "ATE Premium Brake Fluid (DOT 4)", price: 180, short: "High boiling point fluid for extreme driving conditions.", specs: ["Volume: 1 Liter", "DOT 4 specification", "Warranty: N/A"] },
  { id: 4, category: "Brakes", name: "EBC Greenstuff Brake Pads", price: 750, short: "Performance street pads for spirited driving.", specs: ["Material: Kevlar", "Warranty: 12 months"] },
  { id: 5, category: "Brakes", name: "ATE Rear Brake Pads", price: 480, short: "Reliable stopping power for rear wheels.", specs: ["Material: Semi-metallic", "Warranty: 12 months"] },
  { id: 6, category: "Brakes", name: "StopTech Slotted Rotors", price: 1600, short: "Slotted rotors for better heat dissipation.", specs: ["Type: Slotted", "Warranty: 12 months"] },
  { id: 7, category: "Brakes", name: "Brembo Rear Rotors", price: 950, short: "OEM quality rear brake rotors.", specs: ["Type: Solid", "Warranty: 12 months"] },
  { id: 8, category: "Brakes", name: "ATE Brake Caliper", price: 2200, short: "Remanufactured brake caliper.", specs: ["Position: Front Left", "Warranty: 12 months"] },

  // --- ENGINE ---
  { id: 9, category: "Engine", name: "K&N High-Flow Oil Filter", price: 250, short: "Premium filtration for maximum engine protection.", specs: ["Type: Spin-on", "Anti-drainback valve", "Warranty: 12 months"] },
  { id: 10, category: "Engine", name: "NGK Iridium IX Spark Plugs (4pcs)", price: 450, short: "The gold standard in ignition performance.", specs: ["Electrode: Iridium", "Quantity: 4", "Life: Up to 80,000 km"] },
  { id: 11, category: "Engine", name: "K&N Performance Air Filter", price: 350, short: "Washable, reusable, and increases airflow.", specs: ["Type: Panel", "Washable & Reusable", "Warranty: Limited Lifetime"] },
  { id: 12, category: "Engine", name: "Gates Timing Belt Kit", price: 1100, short: "Complete kit with tensioner for precise timing.", specs: ["Material: High-tensile steel", "Kit includes: Belt & Tensioner", "Warranty: 24 months"] },
  { id: 13, category: "Engine", name: "Mobil 1 Full Synthetic Oil", price: 550, short: "Advanced full synthetic engine oil for ultimate wear protection.", specs: ["Volume: 5 Liters", "Grade: 5W-30", "Warranty: N/A"] },
  { id: 14, category: "Engine", name: "Gates Serpentine Belt", price: 320, short: "Durable EPDM rubber belt for long life.", specs: ["Type: Serpentine", "Warranty: 24 months"] },
  { id: 15, category: "Engine", name: "Mahle Engine Gasket Set", price: 1450, short: "Complete top-end gasket set for rebuilds.", specs: ["Includes: Head gasket & seals", "Warranty: 12 months"] },
  { id: 16, category: "Engine", name: "ARP Head Studs", price: 1350, short: "High-strength head studs for performance engines.", specs: ["Material: 8740 Chromoly", "Warranty: Limited Lifetime"] },
  { id: 17, category: "Engine", name: "Gates Water Pump", price: 1200, short: "Durable water pump for cooling system.", specs: ["Material: Cast Aluminum", "Warranty: 24 months"] },
  { id: 18, category: "Engine", name: "Mahle Piston Set", price: 3500, short: "High-quality piston set for rebuilds.", specs: ["Material: Cast Aluminum", "Warranty: 12 months"] },

  // --- ELECTRICAL ---
  { id: 19, category: "Electrical", name: "Optima RedTop Battery", price: 2200, short: "SpiralCell technology for ultimate cranking power.", specs: ["Voltage: 12V", "CCA: 800A", "Warranty: 36 months"] },
  { id: 20, category: "Electrical", name: "Philips X-tremeVision Bulbs", price: 300, short: "Up to 130% more vision on the road.", specs: ["Type: H4", "Color temp: 3400K", "Warranty: 12 months"] },
  { id: 21, category: "Electrical", name: "Bosch Alternator 120A", price: 3500, short: "Remanufactured OEM alternator for reliable charging.", specs: ["Output: 120 Amps", "Voltage: 12V", "Warranty: 12 months"] },
  { id: 22, category: "Electrical", name: "Denso Starter Motor", price: 2800, short: "High-torque starter for quick, reliable engine starts.", specs: ["Voltage: 12V", "Power: 1.4 kW", "Warranty: 12 months"] },
  { id: 23, category: "Electrical", name: "NGK Ignition Coil", price: 650, short: "Provides consistent spark energy for ignition.", specs: ["Type: Coil-on-plug", "Warranty: 12 months"] },
  { id: 24, category: "Electrical", name: "Hella Relay 12V", price: 120, short: "Standard automotive relay for accessories.", specs: ["Voltage: 12V", "Current: 40A", "Warranty: 6 months"] },
  { id: 25, category: "Electrical", name: "Optima YellowTop Battery", price: 2500, short: "Deep-cycle battery for high accessory loads.", specs: ["Voltage: 12V", "CCA: 750A", "Warranty: 36 months"] },
  { id: 26, category: "Electrical", name: "Bosch Spark Plug Wires", price: 450, short: "High-quality spark plug wire set.", specs: ["Material: Silicone", "Warranty: 12 months"] },

  // --- SUSPENSION ---
  { id: 27, category: "Suspension", name: "Monroe OESpectrum Shock Absorber", price: 950, short: "Restores ride control and handling precision.", specs: ["Type: Gas-charged", "Position: Rear", "Warranty: 24 months"] },
  { id: 28, category: "Suspension", name: "Moog Control Arm Assembly", price: 1450, short: "Complete assembly with ball joint and bushings.", specs: ["Material: Forged Steel", "Position: Front Lower", "Warranty: 24 months"] },
  { id: 29, category: "Suspension", name: "KYB Strut Assembly", price: 1800, short: "Pre-assembled strut for easy, quick installation.", specs: ["Type: Complete Strut", "Position: Front", "Warranty: 12 months"] },
  { id: 30, category: "Suspension", name: "Eibach Pro-Kit Lowering Springs", price: 2500, short: "Improves handling and appearance with a lower stance.", specs: ["Drop: 1.2 inches", "Material: Cold-wound steel", "Warranty: Limited Lifetime"] },
  { id: 31, category: "Suspension", name: "Bilstein B4 Shock", price: 1100, short: "OEM replacement shock absorber.", specs: ["Type: Gas-pressure", "Warranty: 24 months"] },
  { id: 32, category: "Suspension", name: "Energy Suspension Bushings", price: 850, short: "Polyurethane bushings for improved handling.", specs: ["Material: Polyurethane", "Warranty: 12 months"] },
  { id: 33, category: "Suspension", name: "Moog Sway Bar Link", price: 220, short: "Direct-fit sway bar link with boots.", specs: ["Position: Front", "Warranty: 12 months"] },
  { id: 34, category: "Suspension", name: "KYB Excel-G Shock", price: 900, short: "Twin-tube shock for OEM ride quality.", specs: ["Type: Gas-charged", "Warranty: 12 months"] },
  { id: 35, category: "Suspension", name: "Eibach Sway Bar Kit", price: 2800, short: "Front and rear sway bar kit.", specs: ["Material: Steel", "Warranty: Limited Lifetime"] },

  // --- FILTERS ---
  { id: 36, category: "Filters", name: "Mann-Filter Fuel Filter", price: 400, short: "Removes contaminants from fuel for clean combustion.", specs: ["Type: Inline", "Micron rating: 5", "Warranty: 12 months"] },
  { id: 37, category: "Filters", name: "Cabin Air Filter (Activated Carbon)", price: 280, short: "Filters dust, pollen, and odors from cabin air.", specs: ["Type: Activated Carbon", "Fits: Most SUVs", "Warranty: 6 months"] },
  { id: 38, category: "Filters", name: "Purolator Air Filter", price: 220, short: "High-capacity paper filter.", specs: ["Type: Panel", "Warranty: 6 months"] },
  { id: 39, category: "Filters", name: "K&N Oil Filter", price: 280, short: "Premium high-flow oil filter.", specs: ["Type: Spin-on", "Warranty: 12 months"] },
  { id: 40, category: "Filters", name: "Mann Cabin Filter", price: 320, short: "Standard cabin air filter.", specs: ["Type: Particulate", "Warranty: 6 months"] },
  { id: 41, category: "Filters", name: "Bosch Oil Filter", price: 200, short: "Reliable OEM replacement filter.", specs: ["Type: Spin-on", "Warranty: 6 months"] },
  { id: 42, category: "Filters", name: "AEM Dryflow Filter", price: 550, short: "Washable synthetic filter.", specs: ["Type: Cone", "Warranty: Limited Lifetime"] },

  // --- BODY & PAINT ---
  { id: 43, category: "Body & Paint", name: "3M Headlight Restoration Kit", price: 350, short: "Restores cloudy headlights to crystal clear.", specs: ["Includes: Sanding discs & polish", "Warranty: N/A"] },
  { id: 44, category: "Body & Paint", name: "OEM Replacement Side Mirror", price: 1200, short: "Direct-fit side mirror with heating and turn signal.", specs: ["Position: Passenger Side", "Features: Heated", "Warranty: 12 months"] },
  { id: 45, category: "Body & Paint", name: "Touch-Up Paint Pen", price: 150, short: "Exact match OEM color touch-up pen.", specs: ["Volume: 10ml", "Warranty: N/A"] },
  { id: 46, category: "Body & Paint", name: "Microfiber Towel Set", price: 180, short: "Gentle microfiber towels for paint care.", specs: ["Quantity: 5", "Warranty: N/A"] },
  { id: 47, category: "Body & Paint", name: "Car Cover (All-Weather)", price: 850, short: "Waterproof cover with soft lining.", specs: ["Size: Universal", "Warranty: 12 months"] },
  { id: 48, category: "Body & Paint", name: "Car Wax (Premium)", price: 280, short: "Long-lasting carnauba wax for shine.", specs: ["Volume: 500ml", "Warranty: N/A"] },
  { id: 49, category: "Body & Paint", name: "Clay Bar Kit", price: 320, short: "Removes contaminants from paint.", specs: ["Includes: Clay bar & lubricant", "Warranty: N/A"] },
  { id: 50, category: "Body & Paint", name: "Ceramic Coating Kit", price: 1500, short: "Professional-grade 9H ceramic coating.", specs: ["Volume: 50ml", "Warranty: 12 months"] }
];

const testimonials = [
  { name: "Chanda M.", role: "Toyota Hilux Owner", text: "Ordered brake pads on Monday, delivered by Wednesday. The pads fit perfectly and the braking is much smoother. Global Auto World makes it easy.", stars: 5 },
  { name: "Mwila K.", role: "Nissan X-Trail Owner", text: "I used to drive around looking for parts. Now I just order here and they deliver. The product descriptions are accurate and the prices are fair.", stars: 5 },
  { name: "Bwalya T.", role: "Fleet Manager", text: "We service a small fleet and Global Auto World has become our go-to for filters and batteries. Reliable stock and fast WhatsApp responses.", stars: 4 }
];
