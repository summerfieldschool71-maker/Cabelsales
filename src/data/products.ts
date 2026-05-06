export type ProductSpec = Record<string, string>;

export type Product = {
  id: string;
  name: string;
  spec: string;
  description: string;
  image: string;
  price: string;
  specs: ProductSpec;
};

export type Category = {
  id: string;
  name: string;
  description: string;
  products: Product[];
};

export const productCategories: Category[] = [
  {
    "id": "wires-and-cables",
    "name": "Wires And Cables",
    "description": "A comprehensive selection of premium wires and cables from trusted brands like Polycab, Finolex and Havells, suitable for residential, commercial and industrial wiring.",
    "products": [
      {
        "id": "polycab-house-wires",
        "name": "Polycab House Wires",
        "spec": "4 sqmm • Single Core • 90 m",
        "description": "Polycab House Wires is a premium wires and cable product from Polycab offered by Cable Sales. Designed for construction, buildings, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/8/334072757/RM/KQ/ER/10965430/polycab-house-wires-500x500.jpg",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "1000 Meter",
          "Wire Size": "4 sqmm",
          "Insulation Material": "PVC",
          "Roll Length": "90 m",
          "Number Of Cores": "Single Core",
          "Suitable for": "Construction, Buildings",
          "Certifications": "IS 694",
          "Country Of Origin": "Made in India"
        }
      },
      {
        "id": "dlink-cat6-cable",
        "name": "Dlink Cat6 Cable",
        "spec": "D-Link • PVC",
        "description": "Dlink Cat6 Cable is a premium wires and cable product from D-Link offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/ANDROID/Default/2021/2/GT/OC/TR/10965430/product-jpeg-500x500.jpg",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "1 Roll",
          "Series": "Cat 6 UTP",
          "Cable Type": "Cat 6",
          "Data Transmission Speed": "100 Mbps",
          "Cable Length": "305 m",
          "Conductor Material": "COPPER",
          "No. of Pairs": "4 Pair",
          "Number Of Pairs": "4 Pair",
          "Shielding": "UTP",
          "Wire Length": "305m",
          "Max Transmission Speed": "100 Mbps",
          "Brand": "D-Link",
          "Patch Panel": "Cat 6",
          "Number Of Conductors": "8",
          "Color": "Blue",
          "Conductor Diameter": ".91",
          "Insulation Material": "PVC",
          "Country of Origin": "Made in India"
        }
      },
      {
        "id": "flexible-core-cable",
        "name": "Flexible Core Cable",
        "spec": "1.5 sqmm • 2 • 100 m",
        "description": "Flexible Core Cable is a premium wires and cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/9/344097593/HX/JX/EK/10965430/flexible-core-cable-500x500.jpg",
        "price": "",
        "specs": {
          "Number of Core": "2",
          "Size": "1.5 sqmm",
          "Material": "Copper",
          "Conductor Type": "copper",
          "Length": "100 m"
        }
      },
      {
        "id": "finolex-cable-wires",
        "name": "Finolex Cable Wires",
        "spec": "0.75 sqmm • 2 Core • 90 m",
        "description": "Finolex Cable Wires is a premium wires and cable product from Finolex offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/8/334104466/OY/XH/WJ/10965430/finolex-cable-500x500.jpg",
        "price": "",
        "specs": {
          "Wire Size": "0.75 sqmm",
          "Roll Length": "90 m",
          "Insulation Material": "FR",
          "Number Of Cores": "2 Core",
          "Conductor": "Aluminium",
          "Current Rating": "5A",
          "Voltage": "240V",
          "Color": "Black",
          "Usage/Application": "Industrial",
          "Certifications": "CE"
        }
      },
      {
        "id": "pvc-insulated-flexible-wire",
        "name": "PVC Insulated Flexible Wire",
        "spec": "Single Core",
        "description": "PVC Insulated Flexible Wire is a premium wires and cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2025/4/505112149/RL/US/AR/10965430/pvc-insulated-flexible-wire-500x500.png",
        "price": "",
        "specs": {
          "Color": "Black",
          "Number of Cores": "Single Core",
          "Conductor Material": "Copper",
          "Shape": "Round",
          "Type": "FR"
        }
      },
      {
        "id": "multi-strand-wire",
        "name": "Multi Strand Wire",
        "spec": "1 sqmm • 1 Core • 1100 V",
        "description": "Multi Strand Wire is a premium wires and cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/8/334080341/YY/TR/UI/10965430/multi-strand-wire-500x500.jpg",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "1 Roll",
          "Wire Size": "1 sqmm",
          "Conductor Material": "Copper",
          "Insulation Material": "FR PVC",
          "Roll Length": "90 m",
          "Number Of Cores": "1 Core",
          "Voltage Rating": "1100 V",
          "Conductor": "Copper",
          "Voltage": "1100V",
          "Packaging Type": "Box",
          "Certifications": "IS 694",
          "Country Of Origin": "Made in India"
        }
      },
      {
        "id": "polycab-3-core-copper-armoured-cable",
        "name": "Polycab 3 Core Copper Armoured Cable",
        "spec": "3 • Polycab • PVC",
        "description": "Polycab 3 Core Copper Armoured Cable is a premium wires and cable product from Polycab offered by Cable Sales. Designed for power cable, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2025/4/505729930/OB/AL/OG/10965430/polycab-3-core-copper-armoured-cable-500x500.png",
        "price": "",
        "specs": {
          "Brand": "Polycab",
          "Conductor Material": "Copper",
          "Insulation Material": "PVC",
          "Application": "Power Cable",
          "Cable Length": "100 meter",
          "Voltage": "220 V",
          "Packaging Type": "Box",
          "Number of Cores": "3"
        }
      },
      {
        "id": "pg-cable-gland",
        "name": "Pg Cable Gland",
        "spec": "Brass",
        "description": "Pg Cable Gland is a premium wires and cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371675171/LA/NF/FQ/10965430/pg-cable-gland-500x500.png",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "100 Piece",
          "Thread Model": "PG 7",
          "Material": "Brass",
          "Color": "White",
          "IP Rating": "IP55",
          "Thread Size": "10mm to 100mm",
          "Country of Origin": "Made in India"
        }
      },
      {
        "id": "havells-4-core-pvc-lt-power-cables",
        "name": "Havells 4 Core PVC LT Power Cables",
        "spec": "4 Core • PVC",
        "description": "Havells 4 Core PVC LT Power Cables is a premium wires and cable product from Havells offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371685104/GH/PP/BR/10965430/havells-4-core-pvc-lt-power-cables-500x500.jpeg",
        "price": "",
        "specs": {
          "Number of Cores": "4 Core",
          "Conductor Material": "Copper",
          "Insulation": "PVC",
          "Type": "LT Power Cable",
          "Inner Sheathing": "FRLSH",
          "Shape": "Round"
        }
      },
      {
        "id": "aluminium-armoured-cable",
        "name": "Aluminium Armoured Cable",
        "spec": "4 sq mm • 6",
        "description": "Aluminium Armoured Cable is a premium wires and cable product offered by Cable Sales. Designed for control cable, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371684922/RN/EA/AL/10965430/aluminium-armoured-cable-500x500.jpeg",
        "price": "",
        "specs": {
          "Number of Core": "6",
          "Conductor Size": "4 sq mm",
          "Application": "Control Cable",
          "Cable Length": "500 meter",
          "Voltage": "660 V",
          "Packaging Type": "Roll"
        }
      },
      {
        "id": "copper-armoured-cable",
        "name": "Copper Armoured Cable",
        "spec": "High-quality industrial product",
        "description": "Copper Armoured Cable is a premium wires and cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/ANDROID/Default/2025/8/533117714/ZH/OV/DN/10965430/product-jpeg-500x500.jpg",
        "price": "",
        "specs": {}
      },
      {
        "id": "plastic-cable-tie",
        "name": "Plastic Cable Tie",
        "spec": "100mm to 1000mm • Novaflex • Nylon",
        "description": "Plastic Cable Tie is a premium wires and cable product from Novaflex offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371683184/OW/BV/LT/10965430/plastic-cable-tie-500x500.jpeg",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "10000 Pack",
          "Color": "Multicolor",
          "Brand": "Novaflex",
          "Usage/Application": "Locking",
          "Width": "1.5mm to 10mm",
          "Length": "100mm to 1000mm",
          "Material": "Nylon",
          "Country of Origin": "Made in India"
        }
      },
      {
        "id": "xlpe-power-cable",
        "name": "Xlpe Power Cable",
        "spec": "35 • 3.5 Core • Polycab",
        "description": "Xlpe Power Cable is a premium wires and cable product from Polycab offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/9/344098062/QW/UL/KX/10965430/xlpe-cable-500x500.jpg",
        "price": "",
        "specs": {
          "No. of Cores": "Single Core",
          "Number of Cores": "3.5 Core",
          "Brand": "Polycab",
          "Conductor Size": "35",
          "Conductor Material": "Aluminum"
        }
      },
      {
        "id": "polycab-5-core-power-cables",
        "name": "Polycab 5 Core Power Cables",
        "spec": "5 Core • 1100 V • PVC",
        "description": "Polycab 5 Core Power Cables is a premium wires and cable product from Polycab offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371685225/XK/MP/HI/10965430/polycab-5-core-power-cables-500x500.jpeg",
        "price": "",
        "specs": {
          "Number of Cores": "5 Core",
          "Conductor Material": "Copper",
          "Insulation": "PVC",
          "Conductor Stranding": "Multistranded",
          "Type": "LT Power Cable",
          "Voltage Rating": "1100 V",
          "Features:": "Affordable Prices",
          "Longer life Expectency": "Excellent conductivity",
          "Heat-resistance": "Easy to use"
        }
      }
    ]
  },
  {
    "id": "industrial-wires",
    "name": "Industrial Wires & Cables",
    "description": "Heavy-duty industrial-grade wires and cables engineered for power distribution, instrumentation and signal applications across factories, plants and infrastructure projects.",
    "products": [
      {
        "id": "lt-power-cable",
        "name": "Lt Power Cable",
        "spec": "3 Core • polycab",
        "description": "Lt Power Cable is a premium industrial wires & cable product from polycab offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371679147/OC/WH/EO/10965430/lt-power-cable-500x500.png",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "50 Meter",
          "Number of Cores": "3 Core",
          "Nominal Voltage": "1100",
          "Number Of Core": "3 Core",
          "Brand": "polycab",
          "Conductor Stranding": "Stranded",
          "Country of Origin": "Made in India"
        }
      },
      {
        "id": "industrial-cables-wires",
        "name": "Industrial Cables Wires",
        "spec": "FR • Copper",
        "description": "Industrial Cables Wires is a premium industrial wires & cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://4.imimg.com/data4/PA/UE/MY-10965430/cables-500x500.jpg",
        "price": "",
        "specs": {
          "No. of Cores": "2 Core",
          "Wire size": "1 sqmm",
          "Conductor": "Copper",
          "Insulation Material": "FR",
          "Material": "Copper",
          "Packaging Type": "Roll"
        }
      },
      {
        "id": "1-core-tescon-cable",
        "name": "1 Core Tescon Cable",
        "spec": "tescon",
        "description": "1 Core Tescon Cable is a premium industrial wires & cable product from tescon offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371683722/SD/NS/PT/10965430/1-core-tescon-cable-500x500.jpeg",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "50 Roll",
          "Size (Cross-sectional Area)": "1 sq mm",
          "Conductor Material": "Copper",
          "Insulation Type": "FR (Flame Retardant)",
          "No. of Cores": "1 Core",
          "Number Of Core": "1 Core",
          "Flexibility": "Stranded",
          "Sheathing": "Sheathed",
          "Fire Resistant": "No",
          "Brand": "tescon",
          "Country Of Origin": "Made in India",
          "Colour": "Red"
        }
      },
      {
        "id": "2-pair-telephone-cable",
        "name": "2 Pair Telephone Cable",
        "spec": "Copper",
        "description": "2 Pair Telephone Cable is a premium industrial wires & cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371682581/WA/XJ/GU/10965430/2-pair-telephone-cable-500x500.jpeg",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "100 Roll",
          "Number of Pairs": "2",
          "Material": "Copper",
          "Conductor Type": "Solid",
          "Color": "Grey",
          "Protection Type": "Shielded",
          "Construction": "Strong"
        }
      },
      {
        "id": "polycab-submersible-cables",
        "name": "Polycab Submersible Cables",
        "spec": "3 • Polycab • PVC",
        "description": "Polycab Submersible Cables is a premium industrial wires & cable product from Polycab offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371684511/EH/LL/BL/10965430/polycab-submersible-cables-500x500.jpeg",
        "price": "",
        "specs": {
          "Material": "PVC",
          "Brand": "Polycab",
          "Number Of Cores": "3",
          "Usage/Application": "Industrial",
          "Core Material": "PVC",
          "Core Type": "3 Core",
          "Color": "White",
          "Packaging Type": "Box"
        }
      },
      {
        "id": "pvc-insulated-cables",
        "name": "PVC Insulated Cables",
        "spec": "200 • Copper",
        "description": "PVC Insulated Cables is a premium industrial wires & cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371687073/BA/LM/VT/10965430/pvc-insulated-cables-500x500.png",
        "price": "",
        "specs": {
          "Length": "200",
          "Packaging Type": "Roll",
          "Part Number": "1",
          "Number Of Core": "1 Core",
          "Type": "FR",
          "Shape": "Round",
          "Material": "Copper",
          "Wire Material": "cable sales",
          "Country of Origin": "Made in India"
        }
      },
      {
        "id": "pvc-multi-core-flexible-cables",
        "name": "Pvc Multi Core Flexible Cables",
        "spec": "2 • cable sales",
        "description": "Pvc Multi Core Flexible Cables is a premium industrial wires & cable product from cable sales offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371684589/TY/DS/RO/10965430/pvc-multi-core-flexible-cables-500x500.jpeg",
        "price": "",
        "specs": {
          "Number of Core": "2",
          "Phase": "Three",
          "Conductor Type": "Solid",
          "Product Type": "cable sales",
          "Conductor Construction": "1",
          "Usage/Application": "cable sales",
          "Brand": "cable sales"
        }
      },
      {
        "id": "aluminium-armoured-cable",
        "name": "Aluminium Armoured Cable",
        "spec": "Plastic and pvc",
        "description": "Aluminium Armoured Cable is a premium industrial wires & cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371682823/XD/GV/CY/10965430/aluminium-armoured-cable-500x500.jpeg",
        "price": "",
        "specs": {
          "Conductor Stranding": "Stranded",
          "Nominal Voltage": "Standard",
          "Cable Size": "Regular",
          "Material": "Plastic and pvc",
          "Color": "Black",
          "Is It Armoured": "Armoured"
        }
      },
      {
        "id": "teflon-coated-cable",
        "name": "Teflon Coated Cable",
        "spec": "Teflon",
        "description": "Teflon Coated Cable is a premium industrial wires & cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371681415/KB/SU/ZN/10965430/teflon-coated-cable-500x500.jpeg",
        "price": "",
        "specs": {
          "Insulating Material": "Teflon",
          "Wire Type": "Cable",
          "Color": "White",
          "Material": "Teflon",
          "Conductor Material": "Copper",
          "Features": "Durable",
          "Usage/Application": "Industrial"
        }
      },
      {
        "id": "instrumentation-signal-cable",
        "name": "Instrumentation Signal Cable",
        "spec": "polycab • pvc copper",
        "description": "Instrumentation Signal Cable is a premium industrial wires & cable product from polycab offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371677466/OF/VP/ED/10965430/instrumentation-signal-cable-500x500.png",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "1000 Meter",
          "Conductor material": "Copper",
          "Protection Type": "Shielded",
          "Usage/Application": "Industrial",
          "Brand": "polycab",
          "Material": "pvc copper"
        }
      },
      {
        "id": "ptfe-multicore-cables",
        "name": "Ptfe Multicore Cables",
        "spec": "PTFE",
        "description": "Ptfe Multicore Cables is a premium industrial wires & cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371683478/KP/WW/PW/10965430/ptfe-multicore-cables-500x500.jpeg",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "0 Meter",
          "Insulating Material": "Rubber",
          "Shielding": "Perfect",
          "Wire Type": "Shielded",
          "Product Type": "Cable",
          "Color": "Black",
          "Material": "PTFE",
          "Power/Voltage": "Standard"
        }
      },
      {
        "id": "rg-6-coaxial-cable",
        "name": "Rg 6 Coaxial Cable",
        "spec": "PVC",
        "description": "Rg 6 Coaxial Cable is a premium industrial wires & cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371682720/CU/BM/FV/10965430/rg-6-coaxial-cable-500x500.jpeg",
        "price": "",
        "specs": {
          "Material": "PVC",
          "Type": "Coaxial Cable",
          "Usage/Application": "Industrial",
          "Color": "Black"
        }
      }
    ]
  },
  {
    "id": "house-wires",
    "name": "House Wires",
    "description": "Flame-retardant FR, FRLS and HFFR house wires from leading Indian brands, designed for safe and reliable electrical wiring in homes, offices and commercial buildings.",
    "products": [
      {
        "id": "havells-life-shield-hffr-house-wire",
        "name": "Havells Life Shield HFFR House Wire",
        "spec": "1.5 sqmm • Single Core • 90 m",
        "description": "Havells Life Shield HFFR House Wire is a premium house wire product from Havells offered by Cable Sales. Designed for buildings, homes, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371687748/II/OS/FS/10965430/polycab-house-wires-500x500.png",
        "price": "",
        "specs": {
          "Wire Size": "1.5 sqmm",
          "Insulation Material": "HFFR",
          "Conductor": "Copper",
          "Roll Length": "90 m",
          "Number Of Cores": "Single Core",
          "Color": "Black",
          "Voltage": "1100V",
          "Suitable for": "Buildings, Homes",
          "Certifications": "IS 694, RoHS Compliant",
          "Country Of Origin": "Made in India"
        }
      },
      {
        "id": "anchor-advance-flame-retardant-house-wires",
        "name": "Anchor Advance Flame Retardant House Wires",
        "spec": "0.75 sqmm • Single Core • 90 m",
        "description": "Anchor Advance Flame Retardant House Wires is a premium house wire product from Anchor offered by Cable Sales. Designed for buildings, homes, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2021/11/DA/KJ/RE/10965430/anchor-advance-fr-house-wires-500x500.jpg",
        "price": "",
        "specs": {
          "Wire Size": "0.75 sqmm",
          "Insulation Material": "FR",
          "Voltage": "1100V",
          "Roll Length": "90 m",
          "Color": "Red",
          "Number Of Cores": "Single Core",
          "Country Of Origin": "Made in India",
          "Suitable for": "Buildings, Homes",
          "Certifications": "IS 694, RoHS Compliant",
          "Conductor": "Copper",
          "Anchor Wire No Wire!": "FR-PVC Insulated Industrial Cable"
        }
      },
      {
        "id": "rr-kabel-superex-flame-retardant-house-wire",
        "name": "RR Kabel Superex Flame Retardant House Wire",
        "spec": "2.5 sqmm • Single Core • 90 m",
        "description": "RR Kabel Superex Flame Retardant House Wire is a premium house wire product from RR Kabel offered by Cable Sales. Designed for homes, buildings, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2021/10/HC/SH/WQ/10965430/rr-kabel-superex-flame-retardant-house-wires-500x500.jpg",
        "price": "",
        "specs": {
          "Wire Size": "2.5 sqmm",
          "Insulation Material": "FR",
          "Roll Length": "90 m",
          "Conductor": "Copper",
          "Color": "Grey",
          "Current Rating": "24A",
          "Number Of Cores": "Single Core",
          "Suitable for": "Homes, Buildings",
          "Certifications": "CE, RoHS Compliant, IS 694",
          "Voltage": "1100V",
          "Country Of Origin": "Made in India",
          "Insulation Thickness": "0.8 mm",
          "Limited Oxygen Index": "> 29 %",
          "Limited Temp. Index": "> 250 degree C"
        }
      },
      {
        "id": "single-core-cables",
        "name": "Single Core Cables",
        "spec": "1.5 sqmm • 90 m • tescon",
        "description": "Single Core Cables is a premium house wire product from tescon offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/8/334801288/JP/PM/HN/10965430/single-core-cables-500x500.jpeg",
        "price": "",
        "specs": {
          "Wire Size": "1.5 sqmm",
          "Insulation Material": "FR PVC",
          "Roll Length": "90 m",
          "Conductor": "Copper",
          "Usage/Application": "Wire Fitting",
          "Brand": "tescon"
        }
      },
      {
        "id": "kei-homecab-fr-house-wire",
        "name": "KEI Homecab FR House Wire",
        "spec": "1.5 sqmm • Single Core • 90 m",
        "description": "KEI Homecab FR House Wire is a premium house wire product from KEI offered by Cable Sales. Designed for homes, buildings, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371687465/DL/AI/UZ/10965430/kei-homecab-fr-house-wire-500x500.png",
        "price": "",
        "specs": {
          "Wire Size": "1.5 sqmm",
          "Brand": "KEI",
          "Roll Length": "90 m",
          "Insulation Material": "FR",
          "Color": "Blue",
          "Conductor": "Copper",
          "Current Rating": "13A",
          "Voltage": "1100V",
          "Number Of Cores": "Single Core",
          "Certifications": "IS 694, RoHS Compliant, CE",
          "Suitable for": "Homes, Buildings",
          "Country Of Origin": "Made in India",
          "Insulation Thickness": "0.6 mm",
          "Operating Temp": "-15 deg C to maximum +85 deg C"
        }
      },
      {
        "id": "finolex-flame-retardant-fr-house-wire",
        "name": "Finolex Flame Retardant (FR) House Wire",
        "spec": "1.5 sqmm • Single Core • 90 m",
        "description": "Finolex Flame Retardant (FR) House Wire is a premium house wire product from Finolex offered by Cable Sales. Designed for homes, buildings, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2021/11/UB/DI/YD/10965430/finolex-house-wires-500x500.jpg",
        "price": "",
        "specs": {
          "Wire Size": "1.5 sqmm",
          "Brand": "Finolex",
          "Color": "Yellow",
          "Insulation Material": "PVC",
          "Roll Length": "90 m",
          "Conductor": "Copper",
          "Current Rating": "7A",
          "Voltage": "1100V",
          "Number Of Cores": "Single Core",
          "Certifications": "IS 694, CE",
          "Suitable for": "Homes, Buildings",
          "Country of Origin": "Made in India"
        }
      },
      {
        "id": "havells-house-wire",
        "name": "Havells House Wire",
        "spec": "0.75 sqmm • 2 Core • 180 m",
        "description": "Havells House Wire is a premium house wire product from Havells offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2021/9/JU/ON/LT/10965430/havells-house-wires-500x500.png",
        "price": "",
        "specs": {
          "Size": "0.75 sqmm",
          "Insulation Material": "FR PVC",
          "Material": "Aluminium",
          "Roll Length": "180 m",
          "Number Of Cores": "2 Core",
          "Color": "Black",
          "Voltage": "440V",
          "Packaging Type": "Bundle"
        }
      },
      {
        "id": "pvc-wire",
        "name": "PVC Wire",
        "spec": "High-quality industrial product",
        "description": "PVC Wire is a premium house wire product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/ANDROID/Default/2025/8/533118428/VW/FV/ZO/10965430/product-jpeg-500x500.jpg",
        "price": "",
        "specs": {}
      }
    ]
  },
  {
    "id": "electric-cables",
    "name": "Electric Cables",
    "description": "Reliable electric cables for power transmission and distribution including LT power cables, flexible copper cables and Tescon make electrical cables.",
    "products": [
      {
        "id": "tescon-electrical-cable",
        "name": "Tescon Electrical Cable",
        "spec": "90m • Tescon • FR",
        "description": "Tescon Electrical Cable is a premium electric cable product from Tescon offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/PDFImage/2023/8/334095602/JF/DL/EG/10965430/tescon-electrical-cable-500x500.png",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "1000 Bundle",
          "No. of Cores": "1 Core",
          "Wire size": "0.75 sqmm",
          "Conductor": "Copper",
          "Insulation Material": "FR",
          "Brand": "Tescon",
          "Roll Length": "90m",
          "Voltage": "1100",
          "Country of Origin": "Made in India",
          "Established in": "2010",
          ",": "Cable Sales"
        }
      },
      {
        "id": "polycab-4-core-lt-power-cable",
        "name": "Polycab 4 Core LT Power Cable",
        "spec": "4 Core • 1100 V • 1010 Meters",
        "description": "Polycab 4 Core LT Power Cable is a premium electric cable product from Polycab offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371685511/WV/WN/KX/10965430/xlpe-power-cable-500x500.jpeg",
        "price": "",
        "specs": {
          "Number of Cores": "4 Core",
          "Conductor Material": "Aluminum",
          "Conductor Stranding": "Multistranded",
          "Is Armoured": "Yes",
          "Type": "LT Power Cable",
          "Voltage Rating": "1100 V",
          "Packaging Type": "Roll",
          "Length": "1010 Meters",
          "Color": "Black"
        }
      },
      {
        "id": "flexible-copper-cables",
        "name": "Flexible Copper Cables",
        "spec": "High-quality industrial product",
        "description": "Flexible Copper Cables is a premium electric cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://tdw.imimg.com/template-tdw/n_image1.jpg",
        "price": "",
        "specs": {}
      }
    ]
  },
  {
    "id": "cable-tray-raceway",
    "name": "Cable Tray & Raceway",
    "description": "Perforated and ladder-type cable trays, raceways and brass cable glands used to support and route electrical cabling in industrial installations.",
    "products": [
      {
        "id": "brass-cable-gland",
        "name": "Brass Cable Gland",
        "spec": "Standard • PVC",
        "description": "Brass Cable Gland is a premium cable tray & raceway product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371682055/IO/FZ/EY/10965430/brass-cable-gland-500x500.jpeg",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "100 Number",
          "Usage/Application": "Industrial",
          "Head Shape": "Round",
          "Surface Treatment": "Perfect",
          "Weight": "Light",
          "Size": "Standard",
          "Cable Diameter": "Regular",
          "Material": "PVC",
          "Color": "Black"
        }
      },
      {
        "id": "raceway-cable-tray",
        "name": "Raceway Cable Tray",
        "spec": "Cable sales • ms and gp • Perforated Cable Tray",
        "description": "Raceway Cable Tray is a premium cable tray & raceway product from Cable sales offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2025/4/505204942/MQ/TE/WR/10965430/raceway-cable-tray-500x500.png",
        "price": "",
        "specs": {
          "Material": "ms and gp",
          "Tray Type": "Perforated Cable Tray",
          "Usage/Application": "Electric Wire Installation",
          "Mounting": "Floor",
          "Brand": "Cable sales",
          "As a leading provider of": "Cable Raceway"
        }
      },
      {
        "id": "perforated-cable-trays",
        "name": "Perforated Cable Trays",
        "spec": "Aluminium • Ladder Type Cable Tray, Perforated Cable Tray",
        "description": "Perforated Cable Trays is a premium cable tray & raceway product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371683834/XT/AD/AH/10965430/perforated-cable-trays-500x500.jpeg",
        "price": "",
        "specs": {
          "Material": "Aluminium",
          "Tray Type": "Ladder Type Cable Tray, Perforated Cable Tray",
          "Shape": "Rectangular",
          "Corrosion Resistance": "Yes",
          "OEM Service": "Yes",
          "Is It Waterproof": "Non Waterproof",
          "Country of Origin": "Made in India",
          "While offering quality assured": "Cable Tray,"
        }
      }
    ]
  },
  {
    "id": "polycab-armoured",
    "name": "Polycab Armoured Cables",
    "description": "Polycab make heavy-duty armoured cables in copper and aluminium variants, ideal for underground and outdoor power distribution.",
    "products": [
      {
        "id": "polycab-armoured-cables",
        "name": "Polycab Armoured Cables",
        "spec": "10 • 4 Core • Polycab",
        "description": "Polycab Armoured Cables is a premium polycab armoured cable product from Polycab offered by Cable Sales. Designed for power cable, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2025/4/505106318/CP/TJ/SA/10965430/polycab-armoured-cables-500x500.png",
        "price": "",
        "specs": {
          "Number Of Cores": "4 Core",
          "Application": "Power Cable",
          "Cable Length": "100 meter",
          "Brand": "Polycab",
          "Size": "10"
        }
      },
      {
        "id": "aluminium-armoured-cables",
        "name": "Aluminium Armoured Cables",
        "spec": "4 Core • 4 • Polycab",
        "description": "Aluminium Armoured Cables is a premium polycab armoured cable product from Polycab offered by Cable Sales. Designed for power cable, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/8/334067525/OP/PR/OE/10965430/aluminium-armoured-cables-500x500.jpg",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "1500 Meter",
          "Number of Core": "4",
          "Brand": "Polycab",
          "Number of Cores": "4 Core",
          "Application": "Power Cable",
          "Packaging Type": "Roll"
        }
      }
    ]
  },
  {
    "id": "cable-fault-locators",
    "name": "Cable Fault Locators & Lighting",
    "description": "Underground cable fault locators and energy-efficient LED tube lighting solutions for utilities and industrial facilities.",
    "products": [
      {
        "id": "led-tube-light",
        "name": "LED Tube Light",
        "spec": "1 Feet • Syska,Philips",
        "description": "LED Tube Light is a premium cable fault locators & lighting product from Syska,Philips offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371684743/IY/IH/AH/10965430/led-tube-light-500x500.jpeg",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "100 Piece",
          "Wattage": "4W",
          "Tube Base Type": "T5,T8,T4",
          "Base Type": "T5",
          "Length": "1 Feet",
          "Brand": "Syska,Philips",
          "IP Rating": "IP55,IP44"
        }
      },
      {
        "id": "underground-cable-fault-locator",
        "name": "Underground Cable Fault Locator",
        "spec": "Industrial • Perfect",
        "description": "Underground Cable Fault Locator is a premium cable fault locators & lighting product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371676406/BL/SO/JY/10965430/industrial-false-locator-500x500.png",
        "price": "",
        "specs": {
          "Usage/Application": "Industrial",
          "Depth Measurement Accuracy": "Perfect",
          "Operation Temperature": "Standard",
          "Spectrum Frequency Range": "Regular",
          "Features": "Long life",
          "Country of Origin": "Made in India"
        }
      }
    ]
  },
  {
    "id": "aluminum-cables",
    "name": "Aluminum Cables",
    "description": "Cost-effective aluminium core cables including Polycab flat submersible cables and 3 core armoured cables for power distribution.",
    "products": [
      {
        "id": "polycab-flat-submersible-cables",
        "name": "Polycab Flat Submersible Cables",
        "spec": "2.5 Sq mm • 3 Core • tescon",
        "description": "Polycab Flat Submersible Cables is a premium aluminum cable product from tescon offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/8/334071260/AD/ZG/WD/10965430/polycab-flat-submersible-cables-500x500.jpg",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "100 Meter",
          "Material": "PVC",
          "Brand": "tescon",
          "Usage/Application": "industrial",
          "Core Material": "PVC",
          "Size": "2.5 Sq mm",
          "Number Of Cores": "3 Core",
          "Packaging Type": "roll"
        }
      },
      {
        "id": "3-core-armoured-cable",
        "name": "3 Core Armoured Cable",
        "spec": "High-quality industrial product",
        "description": "3 Core Armoured Cable is a premium aluminum cable product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://tdw.imimg.com/template-tdw/n_image1.jpg",
        "price": "",
        "specs": {}
      }
    ]
  },
  {
    "id": "ms-conduit",
    "name": "MS Conduit Pipe",
    "description": "Mild steel conduit pipes used for protecting and routing electrical wiring in industrial and commercial installations.",
    "products": [
      {
        "id": "ms-conduit-pipe",
        "name": "MS Conduit Pipe",
        "spec": "20 mm • 1 • AKG",
        "description": "MS Conduit Pipe is a premium ms conduit pipe product from AKG offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2025/4/505519967/PH/TH/SV/10965430/ms-conduit-pipe-500x500.jpg",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "1000 Piece",
          "Type": "Medium (MMS)",
          "Size": "20 mm",
          "Brand": "AKG",
          "Color": "Black",
          "Length": "1",
          "Material": "Galvanized Steel",
          "Usage/Application": "Residential",
          "Country of Origin": "Made in India"
        }
      }
    ]
  },
  {
    "id": "lt-ht-power-cable",
    "name": "LT & HT Power Cables",
    "description": "Low and high tension power cables from Polycab including 1 to 3 core HT power cables for medium voltage applications.",
    "products": [
      {
        "id": "polycab-1-to-3-core-ht-power-cables",
        "name": "Polycab 1 To 3 Core HT Power Cables",
        "spec": "1 Core • 11 KV • Polycab",
        "description": "Polycab 1 To 3 Core HT Power Cables is a premium lt & ht power cable product from Polycab offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2025/4/505125983/FJ/AD/LR/10965430/polycab-1-to-3-core-ht-power-cables-500x500.jpg",
        "price": "",
        "specs": {
          "Brand": "Polycab",
          "Number Of Core": "1 to 3 Core",
          "Insulation": "PVC",
          "Voltage Rating": "11 KV",
          "Current Rating": "220 to 1100 A",
          "Number of Cores": "1 Core"
        }
      }
    ]
  },
  {
    "id": "cable-gland",
    "name": "Cable Glands",
    "description": "PG and brass cable glands for sealing and securing the entry of cables into electrical equipment and enclosures.",
    "products": [
      {
        "id": "cable-pg-gland",
        "name": "Cable pg Gland",
        "spec": "Brass",
        "description": "Cable pg Gland is a premium cable gland product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371685366/RF/KF/YL/10965430/cable-pg-gland-500x500.png",
        "price": "",
        "specs": {
          "Thread Size": "ANY",
          "Material": "Brass",
          "Protection Class": "IP 65",
          "Thread Length": "ANY",
          "Temperature Range": "UPTO 120",
          "Usage/Application": "industrial",
          "Cable Diameter": "8 SQ MM TO 400 SQ MM"
        }
      }
    ]
  },
  {
    "id": "gi-pipes",
    "name": "GI Pipes",
    "description": "Galvanised iron pipes for plumbing, structural and electrical conduit applications, available in multiple sizes and grades.",
    "products": [
      {
        "id": "galvanised-iron-pipe",
        "name": "Galvanised Iron Pipe",
        "spec": "2 inch",
        "description": "Galvanised Iron Pipe is a premium gi pipe product offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/SELLER/Default/2023/12/371682627/RY/XX/LV/10965430/galvanised-iron-pipe-500x500.jpeg",
        "price": "",
        "specs": {
          "Shape": "Round",
          "Grade": "a",
          "Unit Pipe Length": "6m",
          "Country of Origin": "Made in India",
          "Size": "2 inch",
          "Size/Diameter": "1/2 inch"
        }
      }
    ]
  },
  {
    "id": "copper-armoured",
    "name": "Copper Armoured Cables",
    "description": "High-conductivity copper armoured wires and cables built for durable underground and overhead power distribution.",
    "products": [
      {
        "id": "copper-armoured-wires",
        "name": "Copper Armoured Wires",
        "spec": "2 Core • Polycab • XLPE",
        "description": "Copper Armoured Wires is a premium copper armoured cable product from Polycab offered by Cable Sales. Designed for demanding industrial and commercial use, it combines durable construction with reliable performance.",
        "image": "https://5.imimg.com/data5/ANDROID/Default/2025/8/533118643/ZA/YG/AW/10965430/product-jpeg-500x500.jpg",
        "price": "",
        "specs": {
          "Minimum Order Quantity": "1000 Meter",
          "Number of Cores": "2 Core",
          "Size (Cross-Sectional Area)": "1.5 sq.mm",
          "Armour Type": "Wire Armoured",
          "Insulation Material": "XLPE",
          "Conductor Material": "Copper",
          "Voltage Grade": "1.1 kV",
          "Brand": "Polycab",
          "Sheath Type": "FRLS"
        }
      }
    ]
  }
];
