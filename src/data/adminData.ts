export const revenueData = [
  { month: 'Oct', revenue: 42000, orders: 156 },
  { month: 'Nov', revenue: 51000, orders: 189 },
  { month: 'Dec', revenue: 68000, orders: 241 },
  { month: 'Jan', revenue: 57000, orders: 198 },
  { month: 'Feb', revenue: 63000, orders: 212 },
  { month: 'Mar', revenue: 74000, orders: 267 },
  { month: 'Apr', revenue: 82000, orders: 298 },
];

export const categoryData = [
  { category: 'Wires & Cables', sales: 340 },
  { category: 'Industrial', sales: 215 },
  { category: 'House Wires', sales: 180 },
  { category: 'Electric Cables', sales: 140 },
  { category: 'Armoured', sales: 95 },
  { category: 'Cable Tray', sales: 72 },
];

export type UserRole = 'admin' | 'employee';
export type UserStatus = 'active' | 'inactive';

export interface AdminUser {
  id: string;
  name: string;
  email: string;
  phone: string;
  designation: string;
  role: UserRole;
  status: UserStatus;
  joined: string;
  avatar: string;
}

export const usersData: AdminUser[] = [
  { id: 'U001', name: 'Alice Mercer', email: 'alice@cablesale.com', phone: '+1 555-0101', designation: 'Manager', role: 'admin', status: 'active', joined: '2023-01-15', avatar: 'AM' },
  { id: 'U002', name: 'Bob Tranter', email: 'bob@cablesale.com', phone: '+1 555-0102', designation: 'Sales Staff', role: 'employee', status: 'active', joined: '2023-03-22', avatar: 'BT' },
  { id: 'U003', name: 'Carol Hughes', email: 'carol@cablesale.com', phone: '+1 555-0103', designation: 'Delivery', role: 'employee', status: 'active', joined: '2023-05-10', avatar: 'CH' },
  { id: 'U004', name: 'David Kim', email: 'david@cablesale.com', phone: '+1 555-0104', designation: 'Warehouse Staff', role: 'employee', status: 'inactive', joined: '2023-07-01', avatar: 'DK' },
  { id: 'U005', name: 'Eva Santos', email: 'eva@cablesale.com', phone: '+1 555-0105', designation: 'Manager', role: 'admin', status: 'active', joined: '2023-09-18', avatar: 'ES' },
  { id: 'U006', name: 'Frank Wells', email: 'frank@cablesale.com', phone: '+1 555-0106', designation: 'Delivery', role: 'employee', status: 'active', joined: '2024-01-05', avatar: 'FW' },
];

export type ProductStatus = 'in_stock' | 'low_stock' | 'out_of_stock';
export type ProductActiveStatus = 'active' | 'inactive';

export interface AdminProduct {
  id: string;
  name: string;
  description: string;
  category: string;
  price: number;
  stock: number;
  status: ProductStatus;
  sku: string;
  icon: string;
  imageUrl?: string;
  activeStatus: ProductActiveStatus;
}

export const productsData: AdminProduct[] = [
  // Wires & Cables
  { id: 'polycab-house-wires', name: 'Polycab House Wires', description: 'Polycab House Wires — 4 sqmm, Single Core, 90m. Premium wires for construction and buildings. IS 694 certified.', category: 'Wires & Cables', price: 0, stock: 500, status: 'in_stock', sku: 'WC-POL-HW01', icon: '⚡', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/8/334072757/RM/KQ/ER/10965430/polycab-house-wires-500x500.jpg', activeStatus: 'active' },
  { id: 'dlink-cat6-cable', name: 'Dlink Cat6 Cable', description: 'D-Link Cat6 UTP cable — 305m roll, 4 pair, PVC insulation, 100 Mbps data transmission. Ideal for network installations.', category: 'Wires & Cables', price: 0, stock: 200, status: 'in_stock', sku: 'WC-DLK-C601', icon: '🔗', imageUrl: 'https://5.imimg.com/data5/ANDROID/Default/2021/2/GT/OC/TR/10965430/product-jpeg-500x500.jpg', activeStatus: 'active' },
  { id: 'flexible-core-cable', name: 'Flexible Core Cable', description: 'Flexible Core Cable — 1.5 sqmm, 2 core, 100m. Copper conductor for industrial and commercial use.', category: 'Wires & Cables', price: 0, stock: 300, status: 'in_stock', sku: 'WC-FCC-01', icon: '🔌', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/9/344097593/HX/JX/EK/10965430/flexible-core-cable-500x500.jpg', activeStatus: 'active' },
  { id: 'finolex-cable-wires', name: 'Finolex Cable Wires', description: 'Finolex Cable Wires — 0.75 sqmm, 2 Core, 90m. FR insulation, aluminium conductor, 240V, CE certified.', category: 'Wires & Cables', price: 0, stock: 400, status: 'in_stock', sku: 'WC-FIN-CW01', icon: '⚡', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/8/334104466/OY/XH/WJ/10965430/finolex-cable-500x500.jpg', activeStatus: 'active' },
  { id: 'pvc-insulated-flexible-wire', name: 'PVC Insulated Flexible Wire', description: 'PVC Insulated Flexible Wire — Single core, copper conductor, FR type, round shape. For industrial use.', category: 'Wires & Cables', price: 0, stock: 600, status: 'in_stock', sku: 'WC-PVC-FW01', icon: '🔌', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2025/4/505112149/RL/US/AR/10965430/pvc-insulated-flexible-wire-500x500.png', activeStatus: 'active' },
  { id: 'multi-strand-wire', name: 'Multi Strand Wire', description: 'Multi Strand Wire — 1 sqmm, 1 Core, 90m, 1100V. FR PVC insulation, copper conductor. IS 694 certified.', category: 'Wires & Cables', price: 0, stock: 450, status: 'in_stock', sku: 'WC-MSW-01', icon: '⚡', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/8/334080341/YY/TR/UI/10965430/multi-strand-wire-500x500.jpg', activeStatus: 'active' },
  { id: 'polycab-3-core-copper-armoured-cable', name: 'Polycab 3 Core Copper Armoured Cable', description: 'Polycab 3 Core Copper Armoured Cable — 100m, 220V, PVC insulation. For power cable applications.', category: 'Wires & Cables', price: 0, stock: 150, status: 'in_stock', sku: 'WC-POL-3CA01', icon: '🛡️', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2025/4/505729930/OB/AL/OG/10965430/polycab-3-core-copper-armoured-cable-500x500.png', activeStatus: 'active' },
  { id: 'pg-cable-gland', name: 'Pg Cable Gland', description: 'PG Cable Gland — Brass, IP55 rated. Thread size 10mm to 100mm. Made in India.', category: 'Cable Glands', price: 0, stock: 1000, status: 'in_stock', sku: 'CG-PG-01', icon: '🔩', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371675171/LA/NF/FQ/10965430/pg-cable-gland-500x500.png', activeStatus: 'active' },
  { id: 'havells-4-core-pvc-lt-power-cables', name: 'Havells 4 Core PVC LT Power Cables', description: 'Havells 4 Core PVC LT Power Cable — Copper conductor, PVC insulation, FRLSH inner sheathing, round shape.', category: 'Wires & Cables', price: 0, stock: 200, status: 'in_stock', sku: 'WC-HAV-4C01', icon: '⚡', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371685104/GH/PP/BR/10965430/havells-4-core-pvc-lt-power-cables-500x500.jpeg', activeStatus: 'active' },
  { id: 'aluminium-armoured-cable-wc', name: 'Aluminium Armoured Cable', description: 'Aluminium Armoured Cable — 4 sq mm, 6 core, 500m, 660V. For control cable applications.', category: 'Wires & Cables', price: 0, stock: 300, status: 'in_stock', sku: 'WC-AAC-01', icon: '🛡️', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371684922/RN/EA/AL/10965430/aluminium-armoured-cable-500x500.jpeg', activeStatus: 'active' },
  { id: 'copper-armoured-cable', name: 'Copper Armoured Cable', description: 'Copper Armoured Cable — High quality industrial cable for heavy-duty power distribution.', category: 'Copper Armoured', price: 0, stock: 200, status: 'in_stock', sku: 'CA-CAC-01', icon: '🛡️', imageUrl: 'https://5.imimg.com/data5/ANDROID/Default/2025/8/533117714/ZH/OV/DN/10965430/product-jpeg-500x500.jpg', activeStatus: 'active' },
  { id: 'plastic-cable-tie', name: 'Plastic Cable Tie', description: 'Plastic Cable Tie — Nylon, 100mm to 1000mm, 1.5mm to 10mm width. Multicolor, Novaflex brand. Made in India.', category: 'Wires & Cables', price: 0, stock: 5000, status: 'in_stock', sku: 'WC-PCT-01', icon: '🔗', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371683184/OW/BV/LT/10965430/plastic-cable-tie-500x500.jpeg', activeStatus: 'active' },
  { id: 'xlpe-power-cable', name: 'Xlpe Power Cable', description: 'XLPE Power Cable — 3.5 Core, 35 sqmm, Polycab. Aluminium conductor for power distribution.', category: 'LT & HT Power', price: 0, stock: 250, status: 'in_stock', sku: 'LT-XPC-01', icon: '⚡', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/9/344098062/QW/UL/KX/10965430/xlpe-cable-500x500.jpg', activeStatus: 'active' },
  { id: 'polycab-5-core-power-cables', name: 'Polycab 5 Core Power Cables', description: 'Polycab 5 Core Power Cables — 1100V, PVC insulation, multistranded copper conductor. Excellent conductivity.', category: 'Wires & Cables', price: 0, stock: 180, status: 'in_stock', sku: 'WC-POL-5C01', icon: '⚡', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371685225/XK/MP/HI/10965430/polycab-5-core-power-cables-500x500.jpeg', activeStatus: 'active' },

  // Industrial Wires & Cables
  { id: 'lt-power-cable', name: 'Lt Power Cable', description: 'LT Power Cable — 3 Core, 1100V, Polycab. Stranded conductor. Made in India.', category: 'Industrial Wires', price: 0, stock: 300, status: 'in_stock', sku: 'IW-LTP-01', icon: '⚡', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371679147/OC/WH/EO/10965430/lt-power-cable-500x500.png', activeStatus: 'active' },
  { id: 'industrial-cables-wires', name: 'Industrial Cables Wires', description: 'Industrial Cables Wires — FR insulation, copper conductor, 2 Core, 1 sqmm. Packaged in roll.', category: 'Industrial Wires', price: 0, stock: 400, status: 'in_stock', sku: 'IW-ICW-01', icon: '🔌', imageUrl: 'https://4.imimg.com/data4/PA/UE/MY-10965430/cables-500x500.jpg', activeStatus: 'active' },
  { id: '1-core-tescon-cable', name: '1 Core Tescon Cable', description: 'Tescon 1 Core Cable — 1 sq mm, copper conductor, FR flame retardant insulation. Red colour. Made in India.', category: 'Industrial Wires', price: 0, stock: 350, status: 'in_stock', sku: 'IW-TES-1C01', icon: '🔌', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371683722/SD/NS/PT/10965430/1-core-tescon-cable-500x500.jpeg', activeStatus: 'active' },
  { id: '2-pair-telephone-cable', name: '2 Pair Telephone Cable', description: '2 Pair Telephone Cable — Copper, solid conductor, grey, shielded construction. Strong build.', category: 'Industrial Wires', price: 0, stock: 250, status: 'in_stock', sku: 'IW-2PT-01', icon: '📞', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371682581/WA/XJ/GU/10965430/2-pair-telephone-cable-500x500.jpeg', activeStatus: 'active' },
  { id: 'polycab-submersible-cables', name: 'Polycab Submersible Cables', description: 'Polycab Submersible Cables — 3 core, PVC insulation, white colour. For industrial submersible pump use.', category: 'Industrial Wires', price: 0, stock: 200, status: 'in_stock', sku: 'IW-POL-SC01', icon: '💧', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371684511/EH/LL/BL/10965430/polycab-submersible-cables-500x500.jpeg', activeStatus: 'active' },
  { id: 'pvc-insulated-cables', name: 'PVC Insulated Cables', description: 'PVC Insulated Cables — 200m, copper conductor, FR type, 1 core, round shape. Made in India.', category: 'Industrial Wires', price: 0, stock: 350, status: 'in_stock', sku: 'IW-PVC-IC01', icon: '🔌', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371687073/BA/LM/VT/10965430/pvc-insulated-cables-500x500.png', activeStatus: 'active' },
  { id: 'pvc-multi-core-flexible-cables', name: 'Pvc Multi Core Flexible Cables', description: 'PVC Multi Core Flexible Cables — 2 core, solid conductor, three phase. For general industrial use.', category: 'Industrial Wires', price: 0, stock: 280, status: 'in_stock', sku: 'IW-PMC-01', icon: '🔌', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371684589/TY/DS/RO/10965430/pvc-multi-core-flexible-cables-500x500.jpeg', activeStatus: 'active' },
  { id: 'aluminium-armoured-cable-ind', name: 'Aluminium Armoured Cable (Industrial)', description: 'Aluminium Armoured Cable — PVC material, stranded conductor, black, armoured. For industrial wiring.', category: 'Industrial Wires', price: 0, stock: 200, status: 'in_stock', sku: 'IW-AAC-01', icon: '🛡️', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371682823/XD/GV/CY/10965430/aluminium-armoured-cable-500x500.jpeg', activeStatus: 'active' },
  { id: 'teflon-coated-cable', name: 'Teflon Coated Cable', description: 'Teflon Coated Cable — Teflon insulation, copper conductor, white, durable for industrial applications.', category: 'Industrial Wires', price: 0, stock: 150, status: 'in_stock', sku: 'IW-TFC-01', icon: '🔬', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371681415/KB/SU/ZN/10965430/teflon-coated-cable-500x500.jpeg', activeStatus: 'active' },
  { id: 'instrumentation-signal-cable', name: 'Instrumentation Signal Cable', description: 'Instrumentation Signal Cable — Polycab, shielded, PVC copper, copper conductor. For industrial signal use.', category: 'Industrial Wires', price: 0, stock: 200, status: 'in_stock', sku: 'IW-ISC-01', icon: '📡', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371677466/OF/VP/ED/10965430/instrumentation-signal-cable-500x500.png', activeStatus: 'active' },
  { id: 'ptfe-multicore-cables', name: 'Ptfe Multicore Cables', description: 'PTFE Multicore Cables — Rubber insulation, shielded, black, standard voltage. For industrial signal wiring.', category: 'Industrial Wires', price: 0, stock: 120, status: 'in_stock', sku: 'IW-PTFE-01', icon: '🔬', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371683478/KP/WW/PW/10965430/ptfe-multicore-cables-500x500.jpeg', activeStatus: 'active' },
  { id: 'rg-6-coaxial-cable', name: 'Rg 6 Coaxial Cable', description: 'RG 6 Coaxial Cable — PVC insulation, black, coaxial type for industrial and CCTV applications.', category: 'Industrial Wires', price: 0, stock: 300, status: 'in_stock', sku: 'IW-RG6-01', icon: '📡', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371682720/CU/BM/FV/10965430/rg-6-coaxial-cable-500x500.jpeg', activeStatus: 'active' },

  // House Wires
  { id: 'havells-life-shield-hffr-house-wire', name: 'Havells Life Shield HFFR House Wire', description: 'Havells Life Shield HFFR House Wire — 1.5 sqmm, Single Core, 90m, 1100V. IS 694 & RoHS compliant.', category: 'House Wires', price: 0, stock: 500, status: 'in_stock', sku: 'HW-HAV-LS01', icon: '🏠', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371687748/II/OS/FS/10965430/polycab-house-wires-500x500.png', activeStatus: 'active' },
  { id: 'anchor-advance-flame-retardant-house-wires', name: 'Anchor Advance Flame Retardant House Wires', description: 'Anchor FR House Wires — 0.75 sqmm, Single Core, 90m, 1100V. Copper conductor. IS 694 certified.', category: 'House Wires', price: 0, stock: 450, status: 'in_stock', sku: 'HW-ANC-FR01', icon: '🏠', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2021/11/DA/KJ/RE/10965430/anchor-advance-fr-house-wires-500x500.jpg', activeStatus: 'active' },
  { id: 'rr-kabel-superex-flame-retardant-house-wire', name: 'RR Kabel Superex Flame Retardant House Wire', description: 'RR Kabel Superex FR Wire — 2.5 sqmm, Single Core, 90m, 1100V, 24A. CE & IS 694 certified.', category: 'House Wires', price: 0, stock: 400, status: 'in_stock', sku: 'HW-RRK-FR01', icon: '🏠', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2021/10/HC/SH/WQ/10965430/rr-kabel-superex-flame-retardant-house-wires-500x500.jpg', activeStatus: 'active' },
  { id: 'single-core-cables', name: 'Single Core Cables', description: 'Single Core Cables — 1.5 sqmm, 90m, Tescon brand. FR PVC insulation, copper conductor for wire fitting.', category: 'House Wires', price: 0, stock: 350, status: 'in_stock', sku: 'HW-SCC-01', icon: '🏠', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/8/334801288/JP/PM/HN/10965430/single-core-cables-500x500.jpeg', activeStatus: 'active' },
  { id: 'kei-homecab-fr-house-wire', name: 'KEI Homecab FR House Wire', description: 'KEI Homecab FR House Wire — 1.5 sqmm, Single Core, 90m, 1100V, 13A. Blue colour. IS 694 & RoHS certified.', category: 'House Wires', price: 0, stock: 420, status: 'in_stock', sku: 'HW-KEI-FR01', icon: '🏠', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371687465/DL/AI/UZ/10965430/kei-homecab-fr-house-wire-500x500.png', activeStatus: 'active' },
  { id: 'finolex-flame-retardant-fr-house-wire', name: 'Finolex Flame Retardant (FR) House Wire', description: 'Finolex FR House Wire — 1.5 sqmm, Single Core, 90m, 1100V, 7A, yellow. IS 694 & CE certified.', category: 'House Wires', price: 0, stock: 480, status: 'in_stock', sku: 'HW-FIN-FR01', icon: '🏠', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2021/11/UB/DI/YD/10965430/finolex-house-wires-500x500.jpg', activeStatus: 'active' },
  { id: 'havells-house-wire', name: 'Havells House Wire', description: 'Havells House Wire — 0.75 sqmm, 2 Core, 180m, 440V. FR PVC insulation, aluminium conductor, black.', category: 'House Wires', price: 0, stock: 300, status: 'in_stock', sku: 'HW-HAV-HW01', icon: '🏠', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2021/9/JU/ON/LT/10965430/havells-house-wires-500x500.png', activeStatus: 'active' },
  { id: 'pvc-wire', name: 'PVC Wire', description: 'PVC Wire — High quality house wire product for domestic and commercial electrical installations.', category: 'House Wires', price: 0, stock: 600, status: 'in_stock', sku: 'HW-PVC-01', icon: '🏠', imageUrl: 'https://5.imimg.com/data5/ANDROID/Default/2025/8/533118428/VW/FV/ZO/10965430/product-jpeg-500x500.jpg', activeStatus: 'active' },

  // Electric Cables
  { id: 'tescon-electrical-cable', name: 'Tescon Electrical Cable', description: 'Tescon Electrical Cable — 1 Core, 0.75 sqmm, copper, FR insulation, 1100V, 90m. Made in India.', category: 'Electric Cables', price: 0, stock: 400, status: 'in_stock', sku: 'EC-TES-EC01', icon: '⚡', imageUrl: 'https://5.imimg.com/data5/SELLER/PDFImage/2023/8/334095602/JF/DL/EG/10965430/tescon-electrical-cable-500x500.png', activeStatus: 'active' },
  { id: 'polycab-4-core-lt-power-cable', name: 'Polycab 4 Core LT Power Cable', description: 'Polycab 4 Core LT Power Cable — 1100V, aluminium conductor, multistranded, 1010m, armoured, black.', category: 'Electric Cables', price: 0, stock: 200, status: 'in_stock', sku: 'EC-POL-4C01', icon: '⚡', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371685511/WV/WN/KX/10965430/xlpe-power-cable-500x500.jpeg', activeStatus: 'active' },
  { id: 'flexible-copper-cables', name: 'Flexible Copper Cables', description: 'Flexible Copper Cables — High quality electric cable product for demanding industrial and commercial use.', category: 'Electric Cables', price: 0, stock: 300, status: 'in_stock', sku: 'EC-FCC-01', icon: '🔌', imageUrl: 'https://tdw.imimg.com/template-tdw/n_image1.jpg', activeStatus: 'active' },

  // Cable Tray & Raceway
  { id: 'brass-cable-gland', name: 'Brass Cable Gland', description: 'Brass Cable Gland — PVC, round head, black, standard size. For industrial cable entry sealing.', category: 'Cable Glands', price: 0, stock: 1000, status: 'in_stock', sku: 'CG-BCG-01', icon: '🔩', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371682055/IO/FZ/EY/10965430/brass-cable-gland-500x500.jpeg', activeStatus: 'active' },
  { id: 'raceway-cable-tray', name: 'Raceway Cable Tray', description: 'Raceway Cable Tray — MS and GP material, perforated type, floor mounting. For electric wire installation.', category: 'Cable Tray', price: 0, stock: 150, status: 'in_stock', sku: 'CT-RCT-01', icon: '🏗️', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2025/4/505204942/MQ/TE/WR/10965430/raceway-cable-tray-500x500.png', activeStatus: 'active' },
  { id: 'perforated-cable-trays', name: 'Perforated Cable Trays', description: 'Perforated Cable Trays — Aluminium, ladder & perforated type, rectangular, corrosion resistant. Made in India.', category: 'Cable Tray', price: 0, stock: 120, status: 'in_stock', sku: 'CT-PCT-01', icon: '🏗️', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371683834/XT/AD/AH/10965430/perforated-cable-trays-500x500.jpeg', activeStatus: 'active' },

  // Polycab Armoured Cables
  { id: 'polycab-armoured-cables', name: 'Polycab Armoured Cables', description: 'Polycab Armoured Cables — 4 Core, size 10, 100m. For heavy-duty power cable applications.', category: 'Armoured Cables', price: 0, stock: 200, status: 'in_stock', sku: 'AR-POL-AC01', icon: '🛡️', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2025/4/505106318/CP/TJ/SA/10965430/polycab-armoured-cables-500x500.png', activeStatus: 'active' },
  { id: 'aluminium-armoured-cables', name: 'Aluminium Armoured Cables', description: 'Aluminium Armoured Cables — 4 Core, 4 sqmm, Polycab. For power cable distribution. Roll packaging.', category: 'Armoured Cables', price: 0, stock: 180, status: 'in_stock', sku: 'AR-POL-AAC01', icon: '🛡️', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/8/334067525/OP/PR/OE/10965430/aluminium-armoured-cables-500x500.jpg', activeStatus: 'active' },

  // Cable Fault Locators & Lighting
  { id: 'led-tube-light', name: 'LED Tube Light', description: 'LED Tube Light — 4W, 1 Feet, T5/T8/T4 base, IP55/IP44 rated. Syska & Philips brands available.', category: 'Fault Locators', price: 0, stock: 500, status: 'in_stock', sku: 'FL-LED-TL01', icon: '💡', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371684743/IY/IH/AH/10965430/led-tube-light-500x500.jpeg', activeStatus: 'active' },
  { id: 'underground-cable-fault-locator', name: 'Underground Cable Fault Locator', description: 'Underground Cable Fault Locator — Industrial, long life. For accurate underground cable fault detection.', category: 'Fault Locators', price: 0, stock: 30, status: 'low_stock', sku: 'FL-UCF-01', icon: '🔍', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371676406/BL/SO/JY/10965430/industrial-false-locator-500x500.png', activeStatus: 'active' },

  // Aluminum Cables
  { id: 'polycab-flat-submersible-cables', name: 'Polycab Flat Submersible Cables', description: 'Polycab Flat Submersible Cables — 2.5 sq mm, 3 Core, PVC, tescon brand. For industrial submersible use.', category: 'Aluminum Cables', price: 0, stock: 200, status: 'in_stock', sku: 'AL-PFS-01', icon: '💧', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/8/334071260/AD/ZG/WD/10965430/polycab-flat-submersible-cables-500x500.jpg', activeStatus: 'active' },
  { id: '3-core-armoured-cable', name: '3 Core Armoured Cable', description: '3 Core Armoured Cable — High quality aluminium cable for power distribution and industrial use.', category: 'Aluminum Cables', price: 0, stock: 150, status: 'in_stock', sku: 'AL-3CA-01', icon: '🛡️', imageUrl: 'https://tdw.imimg.com/template-tdw/n_image1.jpg', activeStatus: 'active' },

  // MS Conduit
  { id: 'ms-conduit-pipe', name: 'MS Conduit Pipe', description: 'MS Conduit Pipe — 20mm, galvanised steel, AKG brand. For residential electrical wiring protection. Made in India.', category: 'MS Conduit', price: 0, stock: 1000, status: 'in_stock', sku: 'MC-MSP-01', icon: '🔧', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2025/4/505519967/PH/TH/SV/10965430/ms-conduit-pipe-500x500.jpg', activeStatus: 'active' },

  // LT & HT Power Cables
  { id: 'polycab-1-to-3-core-ht-power-cables', name: 'Polycab 1 To 3 Core HT Power Cables', description: 'Polycab HT Power Cables — 1 to 3 Core, 11KV, PVC insulation, 220–1100A current rating. For high tension use.', category: 'LT & HT Power', price: 0, stock: 100, status: 'in_stock', sku: 'LT-POL-HT01', icon: '⚡', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2025/4/505125983/FJ/AD/LR/10965430/polycab-1-to-3-core-ht-power-cables-500x500.jpg', activeStatus: 'active' },

  // Cable Glands
  { id: 'cable-pg-gland', name: 'Cable Pg Gland', description: 'Cable PG Gland — Brass, IP65, any thread size, for 8–400 sq mm cables. Up to 120°C temperature rating.', category: 'Cable Glands', price: 0, stock: 800, status: 'in_stock', sku: 'CG-CPG-01', icon: '🔩', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371685366/RF/KF/YL/10965430/cable-pg-gland-500x500.png', activeStatus: 'active' },

  // GI Pipes
  { id: 'galvanised-iron-pipe', name: 'Galvanised Iron Pipe', description: 'Galvanised Iron Pipe — 2 inch, round, grade A, 6m unit length. For plumbing, structural and conduit use.', category: 'GI Pipes', price: 0, stock: 200, status: 'in_stock', sku: 'GI-GIP-01', icon: '🔧', imageUrl: 'https://5.imimg.com/data5/SELLER/Default/2023/12/371682627/RY/XX/LV/10965430/galvanised-iron-pipe-500x500.jpeg', activeStatus: 'active' },

  // Copper Armoured
  { id: 'copper-armoured-wires', name: 'Copper Armoured Wires', description: 'Copper Armoured Wires — 2 Core, 1.5 sq mm, Polycab, XLPE insulation, 1.1kV, wire armoured, FRLS sheath.', category: 'Copper Armoured', price: 0, stock: 250, status: 'in_stock', sku: 'CA-CAW-01', icon: '🛡️', imageUrl: 'https://5.imimg.com/data5/ANDROID/Default/2025/8/533118643/ZA/YG/AW/10965430/product-jpeg-500x500.jpg', activeStatus: 'active' },
];

export type OrderStatus = 'pending' | 'processing' | 'shipped' | 'delivered' | 'cancelled';

export interface AdminOrder {
  id: string;
  customer: string;
  email: string;
  products: string;
  total: number;
  status: OrderStatus;
  date: string;
  items: number;
}

export const ordersData: AdminOrder[] = [
  { id: 'ORD-2024-001', customer: 'BuildCo Ltd', email: 'orders@buildco.com', products: 'Polycab Armoured Cables, MS Conduit Pipe', total: 1240.50, status: 'delivered', date: '2024-04-01', items: 3 },
  { id: 'ORD-2024-002', customer: 'TechNet Solutions', email: 'procurement@technet.com', products: 'Dlink Cat6 Cable × 500m', total: 425.00, status: 'shipped', date: '2024-04-05', items: 1 },
  { id: 'ORD-2024-003', customer: 'Marina Bay Yachts', email: 'supply@marinabay.com', products: 'Flexible Core Cable × 200m', total: 1240.00, status: 'processing', date: '2024-04-08', items: 2 },
];

export const recentActivity = [
  { id: 1, type: 'order', message: 'New order ORD-2024-003 from Marina Bay Yachts', time: '2 min ago', color: 'bg-blue-100 text-blue-600' },
  { id: 2, type: 'user', message: 'New employee Frank Wells added', time: '15 min ago', color: 'bg-green-100 text-green-600' },
];
