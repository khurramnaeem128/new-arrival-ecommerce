
const c = (name, hex, image) => ({ name, hex, image })

const productColors = [
  // SHOES (1–10)
  [c('Red','#dd0a0a','photo-1542291026-7eec264c27ff'), c('White','#f5f5f5','photo-1460353581641-37baddab0fa2'), c('Black','#171717','photo-1543508282-6319a3e2621f')],
  [c('Blue','#1422e7','photo-1543163521-1bf539c55dd2'), c('White','#f5f5f5','photo-1552419272-b0d8e736ea2d'), c('Black','#171717','photo-1596702874230-b5706dfb5bc7')],
   [c('White','#f5f5f5','photo-1600185365926-3a2ce3cdb9eb'), c('Brown','#795548','photo-1622920883841-5bf72e392d8f'), c('Grey','#888888','photo-1728724794795-681832a6afd0')],
  [c('White','#f5f5f5','photo-1460353581641-37baddab0fa2'), c('Grey','#888888','photo-1699092372473-a829f4421580'), c('Black','#171717','photo-1793993519699-9777083bf268')],
  [c('Brown','#795548','photo-1616406432452-07bc5938759d'), c('Black','#171717','photo-1784822041007-a2083ecb1b37'), c('Grey','#888888','photo-1678784973551-f38208de2529')],
  [c('Red','#bd3030','photo-1584564515943-b54cbb61836b'), c('Blue','#315b91','photo-1764155161021-bab07b550c01'), c('Pink','#d99aaf','photo-1513091250092-b06c2b7981bc')],
  [c('White','#f5f5f5','photo-1692536631218-ce4264088abe'), c('Pink','#d99aaf','photo-1617370653117-ff3a94af6cef'), c('Pink Stripe','#e8a0b4','photo-1601233216647-4fb22eb08425')],
  [c('Black','#171717','photo-1760616172899-0681b97a2de3'), c('Brown','#795548','photo-1662541089338-c7d53b88be70'), c('Black & White','#c9c9c9','photo-1784822041102-274cf37c7304')],
  [c('Black', '#171717', 'photo-1653868249857-c95d5a3f6109'),
  c('Brown', '#8B4513', 'photo-1558936854-70d64706e918'),
  c('Mustard', '#D4A017', 'photo-1603191659812-ee978eeeef76')],
  [c('Black', '#000000', 'photo-1600359246079-1ada84c4e359'),
  c('White', '#ffffff', 'photo-1790047460059-c2c8a1b8695f'),
  c('Blue', '#2563eb', 'photo-1759040655848-60ac4a7906b4')],


  // CLOTHING (11–20)
  
  [c('Black', '#000000', 'photo-1551028719-00167b16eac5'),
  c('Black 2', '#111111', 'photo-1521223890158-f9f7c3d5d504'),
  c('Mustard', '#C49A45', 'photo-1695335753902-7ef11740fbb8'),],
  [c('Black', '#000000', 'photo-1562135291-7728cc647783'),
  c('White', '#ffffff', 'photo-1778671394516-8270eac13c42'),
  c('Red', '#dc2626', 'photo-1624373607006-348f61ea2d76'),],
  [c('Black 2', '#111111', 'photo-1521223890158-f9f7c3d5d504'),
  c('Black', '#000000', 'photo-1551028719-00167b16eac5'),
  c('Mustard', '#C49A45', 'photo-1695335753902-7ef11740fbb8'),],
  [c('White', '#ffffff', 'photo-1598033129183-c4f50c736f10'),
  c('Black', '#000000', 'photo-1625910513413-c23b8bb81cba'),
  c('Grey', '#808080', 'photo-1720514496503-c399e2af61d2'),],
  [c('Black', '#000000', 'photo-1499972777470-6a932ea55420'),
  c('White', '#ffffff', 'photo-1620799140188-3b2a02fd9a77'),
  c('Blue', '#2563eb', 'photo-1636923611438-8fd1e53ed06c'),],
  [c('Blue', '#2563eb', 'photo-1714143136372-ddaf8b606da7'),
  c('Black', '#000000', 'photo-1718252540511-e958742e4165'),
  c('Black 2', '#111111', 'photo-1718252540617-6ecda2b56b57'),],
  [c('Black', '#000000', 'photo-1618354691551-44de113f0164'),
  c('White', '#ffffff', 'photo-1505308105194-5f5be740d93d'),
  c('Grey', '#808080', 'photo-1665658841493-459ff055baec'),],
  [c('White', '#ffffff', 'photo-1603252109303-2751441dd157'),
  c('Blue', '#2563eb', 'photo-1594938291221-94f18cbb5660'),
  c('White 2', '#f5f5f5', 'photo-1598033129183-c4f50c736f10'),],
  [
  c('White', '#ffffff', 'photo-1719473456953-bf41de642bde'),
  c('Cream', '#F5E6CC', 'photo-1719473442938-c605886ba1c3'),
  c('Black', '#000000', 'photo-1719473442915-016f3ebda79a'),],
  [
  c('White', '#f5f5f5', 'photo-1548126032-079a0fb0099d'),
  c('Brown', '#8B4513', 'photo-1551028719-00167b16eac5'),
  c('Black', '#171717', 'photo-1618354691229-88d47f285158'),
],
 
  // WATCHES (21–30)
  [c('White', '#f5f5f5', 'photo-1523275335684-37898b6baf30'),
  c('Brown', '#8B4513', 'photo-1524592094714-0f0654e20314'),
  c('Black', '#171717', 'photo-1508685096489-7aacd43bd3b1')],
  [c('Black', '#171717', 'photo-1612817159949-195b6eb9e31a'),
  c('Blue', '#2563eb', 'photo-1619134778706-7015533a6150'),
  c('White', '#f5f5f5', 'photo-1523275335684-37898b6baf30'),],
  [c('Brown', '#8B4513', 'photo-1533139502658-0198f920d8e8'),
  c('Black', '#171717', 'photo-1612817159949-195b6eb9e31a'),
  c('Blue', '#2563eb', 'photo-1619134778706-7015533a6150'),],
  [c('Black','#171717'), c('Silver','#c0c0c0'), c('Gold','#c9a34e')],
/*
  [c('Black','#171717'), c('Blue','#315b91'), c('Grey','#888888')],
  [c('Gold','#c9a34e'), c('Silver','#c0c0c0'), c('Black','#171717')],
  [c('Brown','#795548'), c('Black','#171717'), c('Tan','#bd8b59')],
  [c('Silver','#c0c0c0'), c('Black','#171717'), c('Gold','#c9a34e')],
  [c('Black','#171717'), c('Brown','#795548'), c('Silver','#c0c0c0')],
  [c('Silver','#c0c0c0'), c('Black','#171717'), c('Gold','#c9a34e')],

  // ELECTRONICS (31–40)
  [c('Black','#171717'), c('White','#f5f5f5'), c('Blue','#315b91')],
  [c('White','#f5f5f5'), c('Black','#171717'), c('Pink','#d99aaf')],
  [c('Black','#171717'), c('Blue','#315b91'), c('Grey','#888888')],
  [c('Black','#171717'), c('White','#f5f5f5'), c('Grey','#888888')],
  [c('Black','#171717'), c('White','#f5f5f5'), c('Grey','#888888')],
  [c('Black','#171717'), c('White','#f5f5f5'), c('Silver','#c0c0c0')],
  [c('Black','#171717'), c('White','#f5f5f5'), c('Blue','#315b91')],
  [c('White','#f5f5f5'), c('Black','#171717'), c('Gold','#c9a34e')],
  [c('White','#f5f5f5'), c('Black','#171717'), c('Grey','#888888')],
  [c('Black','#171717'), c('Silver','#c0c0c0'), c('White','#f5f5f5')],

  // BAGS (41–50)
  [c('Black','#171717'), c('Navy','#203b65'), c('Grey','#888888')],
  [c('Brown','#795548'), c('Black','#171717'), c('Beige','#d8c3a5')],
  [c('Black','#171717'), c('Tan','#bd8b59'), c('Cream','#e8dfce')],
  [c('Black','#171717'), c('Grey','#888888'), c('Navy','#203b65')],
  [c('Black','#171717'), c('Brown','#795548'), c('Beige','#d8c3a5')],
  [c('Beige','#d8c3a5'), c('Black','#171717'), c('White','#f5f5f5')],
  [c('Black','#171717'), c('Navy','#203b65'), c('Brown','#795548')],
  [c('Black','#171717'), c('Brown','#795548'), c('Tan','#bd8b59')],
  [c('Grey','#888888'), c('Black','#171717'), c('Navy','#203b65')],
  [c('Black','#171717'), c('Brown','#795548'), c('Tan','#bd8b59')],

  // ACCESSORIES (51–60)
  [c('Black','#171717'), c('Brown','#795548'), c('Gold','#c9a34e')],
  [c('Gold','#c9a34e'), c('Silver','#c0c0c0'), c('Rose Gold','#b76e79')],
  [c('Black','#171717'), c('Brown','#795548'), c('Tan','#bd8b59')],
  [c('Silver','#c0c0c0'), c('Black','#171717'), c('Gold','#c9a34e')],
  [c('Gold','#c9a34e'), c('Silver','#c0c0c0'), c('Rose Gold','#b76e79')],
  [c('Silver','#c0c0c0'), c('Gold','#c9a34e'), c('Black','#171717')],
  [c('Black','#171717'), c('Blue','#315b91'), c('Pink','#d99aaf')],
  [c('Black','#171717'), c('Silver','#c0c0c0'), c('Gold','#c9a34e')],
  [c('Beige','#d8c3a5'), c('Grey','#888888'), c('Brown','#795548')],
  [c('Gold','#c9a34e'), c('Silver','#c0c0c0'), c('Black','#171717')],

  // HOME & LIVING (61–70)
  [c('Black','#171717'), c('White','#f5f5f5'), c('Gold','#c9a34e')],
  [c('White','#f5f5f5'), c('Beige','#d8c3a5'), c('Blue','#315b91')],
  [c('Black','#171717'), c('White','#f5f5f5'), c('Gold','#c9a34e')],
  [c('Beige','#d8c3a5'), c('Grey','#888888'), c('Green','#68734b')],
  [c('White','#f5f5f5'), c('Brown','#795548'), c('Black','#171717')],
  [c('Black','#171717'), c('White','#f5f5f5'), c('Brown','#795548')],
  [c('White','#f5f5f5'), c('Pink','#d99aaf'), c('Beige','#d8c3a5')],
  [c('Beige','#d8c3a5'), c('Grey','#888888'), c('White','#f5f5f5')],
  [c('Brown','#795548'), c('Beige','#d8c3a5'), c('Grey','#888888')],
  [c('White','#f5f5f5'), c('Terracotta','#bd7655'), c('Green','#68734b')],

  // BEAUTY & PERSONAL CARE (71–80)
  [c('Rose','#d99a9a'), c('Ivory','#f1e5cf'), c('Peach','#f4b183')],
  [c('Pink','#d99aaf'), c('Clear','#f5f5f5'), c('Amber','#c58b36')],
  [c('White','#f5f5f5'), c('Pink','#d99aaf'), c('Peach','#f4b183')],
  [c('White','#f5f5f5'), c('Green','#68734b'), c('Blue','#315b91')],
  [c('Rose','#d99a9a'), c('Peach','#f4b183'), c('Berry','#873b56')],
  [c('Black','#171717'), c('Rose Gold','#b76e79'), c('White','#f5f5f5')],
  [c('Nude','#d8b49a'), c('Pink','#d99aaf'), c('Brown','#795548')],
  [c('Rose','#d99a9a'), c('Ivory','#f1e5cf'), c('Peach','#f4b183')],
  [c('White','#f5f5f5'), c('Green','#68734b'), c('Pink','#d99aaf')],
  [c('White','#f5f5f5'), c('Rose','#d99a9a'), c('Peach','#f4b183')],

*/]

const sizes = {
  Shoes: ['39', '40', '41', '42', '43'],
  Clothing: ['S', 'M', 'L', 'XL'],
}

// Each product has its own image ID.
// Images are assigned in the same order as products below.

const productData = [
  // SHOES
  ['Premium Running Sneakers', 'Shoes', 5200, 6500, 4.8, 25, 'Lightweight running sneakers for everyday comfort.', 'photo-1542291026-7eec264c27ff' , 'photo-1543508282-6319a3e2621f' ],
  ['Floral High Heels', 'Shoes', 4500, 5500, 4.7, 18, 'Minimal white sneakers with a clean modern design.', 'photo-1622920883841-5bf72e392d8f'],
  ['Urban Sports Shoes', 'Shoes', 5800, 6900, 4.9, 14, 'Sporty shoes designed for daily movement.', 'photo-1495555961986-6d4c1ecb7be3'],
  ['Casual Canvas Shoes', 'Shoes', 3200, 4000, 4.5, 30, 'Comfortable canvas shoes for casual outfits.', 'photo-1460353581641-37baddab0fa2'],
  ['Premium Leather Loafers', 'Shoes', 6800, 7900, 4.8, 12, 'Smart leather loafers for a polished look.', 'photo-1600185365483-26d7a4cc7519'],
  ['Kids Shoes', 'Shoes', 1900, 2900, 4.6, 21, 'Flexible trainers for walking and running.', 'photo-1552346154-21d32810aba3'],
  ['Ladies Soft Slippers', 'Shoes', 2500, 3000, 4.7, 16, 'Modern streetwear sneakers with a bold design.', 'photo-1549298916-b41d501d3772'],
  ['Everyday Slip-On Shoes', 'Shoes', 2900, 3500, 4.5, 28, 'Easy slip-on shoes for everyday use.', 'photo-1551107696-a4b0c5a0d9a2'],
  ['Premium Formal Shoes', 'Shoes', 7200, 8500, 4.9, 9, 'Elegant formal footwear for special occasions.', 'photo-1539185441755-769473a23570'],
  ['Outdoor Adventure Shoes', 'Shoes', 6200, 7400, 4.8, 13, 'Durable shoes for outdoor activities.', 'photo-1514989940723-e8e51635b782'],

  // CLOTHING
  ['Classic Leather Jacket', 'Clothing', 8500, 10000, 4.9, 12, 'A timeless jacket with a premium finish.', 'photo-1548126032-079a0fb0099d'],
  ['Premium Cotton T-Shirt', 'Clothing', 1800, 2300, 4.7, 40, 'Soft cotton T-shirt for everyday wear.', 'photo-1591047139829-d91aecb6caea'],
  ['Casual Denim Jacket', 'Clothing', 5200, 6200, 4.8, 16, 'A versatile denim jacket for casual styling.', 'photo-1551028719-00167b16eac5'],
  ['Classic Polo Shirt', 'Clothing', 2200, 2800, 4.6, 32, 'Smart casual polo shirt with a comfortable fit.', 'photo-1598033129183-c4f50c736f10'],
  ['Premium Hoodie', 'Clothing', 3800, 4500, 4.8, 24, 'Warm and comfortable hoodie for daily use.', 'photo-1618354691373-d851c5c3a990'],
  ['Slim Fit Jeans', 'Clothing', 4200, 5000, 4.7, 20, 'Modern slim-fit denim with a clean finish.', 'photo-1576566588028-4147f3842f27'],
  ['Casual Sweatshirt', 'Clothing', 3400, 4100, 4.6, 19, 'Comfortable sweatshirt for relaxed outfits.', 'photo-1521572163474-6864f9cf17ab'],
  ['Formal Dress Shirt', 'Clothing', 3600, 4300, 4.8, 15, 'A neat formal shirt for work and events.', 'photo-1596755094514-f87e34085b2c'],
  ['Classic Chino Trousers', 'Clothing', 3900, 4700, 4.7, 17, 'Versatile trousers for smart casual outfits.', 'photo-1627225924765-552d49cf47ad'],
  ['Premium Winter Coat', 'Clothing', 9800, 11500, 4.9, 8, 'A warm winter coat with a refined look.', 'photo-1618354691229-88d47f285158'],

  // WATCHES
  ['Modern Smart Watch', 'Watches', 7800, 9000, 4.9, 18, 'Smart watch with a modern everyday design.', 'photo-1523275335684-37898b6baf30'],
  ['Classic Analog Watch', 'Watches', 6200, 7500, 4.8, 12, 'Elegant analog watch with a timeless dial.', 'photo-1524592094714-0f0654e20314'],
  ['Minimalist Wrist Watch', 'Watches', 4900, 5900, 4.7, 20, 'Minimal wristwatch for everyday styling.', 'photo-1524805444758-089113d48a6d'],
  ['Premium Chronograph Watch', 'Watches', 9500, 11000, 4.9, 9, 'Statement chronograph-inspired watch design.', 'photo-1508685096489-7aacd43bd3b1'],
  ['Digital Sports Watch', 'Watches', 3800, 4600, 4.6, 25, 'Sporty digital watch for active lifestyles.', 'photo-1523170335258-f5ed11844a49'],
  ['Luxury Gold Tone Watch', 'Watches', 8800, 10500, 4.8, 7, 'Gold-tone watch with a sophisticated finish.', 'photo-1547996160-81dfa63595aa'],
  ['Classic Leather Strap Watch', 'Watches', 5700, 6800, 4.7, 14, 'Classic watch with a leather-style strap.', 'photo-1434056886845-dac89ffe9b56'],
  ['Modern Mesh Strap Watch', 'Watches', 6500, 7800, 4.8, 11, 'Modern mesh strap with a sleek profile.', 'photo-1619134778706-7015533a6150'],
  ['Everyday Casual Watch', 'Watches', 4200, 5000, 4.6, 22, 'Versatile watch for daily wear.', 'photo-1612817159949-195b6eb9e31a'],
  ['Premium Steel Watch', 'Watches', 8200, 9700, 4.9, 10, 'Polished steel-style watch with a premium look.', 'photo-1533139502658-0198f920d8e8'],

  // ELECTRONICS
  ['Wireless Headphones', 'Electronics', 6500, 7500, 4.8, 20, 'Comfortable wireless headphones for daily listening.', 'photo-1505740420928-5e560c06d30e'],
  ['Bluetooth Earbuds', 'Electronics', 4200, 5000, 4.7, 30, 'Compact wireless earbuds for music and calls.', 'photo-1590658268037-6bf12165a8df'],
  ['Portable Bluetooth Speaker', 'Electronics', 5500, 6500, 4.8, 16, 'Portable speaker for music at home or outdoors.', 'photo-1608043152269-423dbba4e7e1'],
  ['Wireless Gaming Mouse', 'Electronics', 2800, 3400, 4.6, 25, 'Responsive wireless mouse for work and gaming.', 'photo-1527814050087-3793815479db'],
  ['Mechanical Keyboard', 'Electronics', 7200, 8500, 4.9, 10, 'Mechanical keyboard with a modern layout.', 'photo-1587829741301-dc798b83add3'],
  ['HD Webcam', 'Electronics', 4900, 5800, 4.7, 14, 'HD webcam for meetings and video calls.', 'photo-1587826080692-f439cd0b70da'],
  ['Fast Charging Power Bank', 'Electronics', 3500, 4200, 4.8, 28, 'Portable power bank for everyday charging.', 'photo-1609091839311-d5365f9ff1c5'],
  ['Smart LED Desk Light', 'Electronics', 3100, 3800, 4.6, 19, 'Modern LED desk light for your workspace.', 'photo-1507473885765-e6ed057f782c'],
  ['Wireless Charging Pad', 'Electronics', 2400, 3000, 4.5, 35, 'Convenient wireless charging pad.', 'photo-1592899677977-9c10ca588bbd'],
  ['Compact Digital Camera', 'Electronics', 18500, 21000, 4.9, 6, 'Compact camera for capturing everyday moments.', 'photo-1516035069371-29a1b244cc32'],

  // BAGS
  ['Premium Travel Backpack', 'Bags', 3500, 4200, 4.7, 30, 'Spacious backpack for travel and everyday use.', 'photo-1553062407-98eeb64c6a62'],
  ['Classic Leather Handbag', 'Bags', 6200, 7400, 4.9, 12, 'Elegant handbag with a classic silhouette.', 'photo-1548036328-c9fa89d128fa'],
  ['Everyday Shoulder Bag', 'Bags', 2800, 3400, 4.6, 25, 'Practical shoulder bag for daily essentials.', 'photo-1584917865442-de89df76afd3'],
  ['Laptop Carry Bag', 'Bags', 4200, 5000, 4.8, 18, 'Protective laptop bag for work and study.', 'photo-1622560480654-d96214fdc887'],
  ['Mini Crossbody Bag', 'Bags', 2500, 3100, 4.7, 22, 'Compact crossbody bag for essentials.', 'photo-1590874103328-eac38a683ce7'],
  ['Classic Tote Bag', 'Bags', 2200, 2800, 4.6, 35, 'Simple tote bag with useful everyday space.', 'photo-1565026057447-bc90a3dceb87'],
  ['Weekend Duffel Bag', 'Bags', 4800, 5700, 4.8, 13, 'Roomy duffel bag for short trips.', 'photo-1547949003-9792a18a2601'],
  ['Premium Wallet', 'Bags', 1900, 2400, 4.7, 40, 'Compact wallet for cards and cash.', 'photo-1591561954557-26941169b49e'],
  ['Travel Organizer Bag', 'Bags', 1600, 2100, 4.5, 32, 'Organizer pouch for travel essentials.', 'photo-1553062407-98eeb64c6a62'],
  ['Structured Office Bag', 'Bags', 5900, 7000, 4.8, 11, 'Structured bag for a professional everyday look.', 'photo-1584917865442-de89df76afd3'],

  // ACCESSORIES
  ['Premium Sunglasses', 'Accessories', 2500, 3000, 4.6, 15, 'Classic sunglasses with a modern frame.', 'photo-1511499767150-a48a237f0083'],
  ['Minimalist Bracelet', 'Accessories', 1800, 2300, 4.7, 24, 'Minimal bracelet for everyday styling.', 'photo-1611591437281-460bfbe1220a'],
  ['Classic Leather Belt', 'Accessories', 2200, 2700, 4.8, 20, 'Versatile belt with a clean finish.', 'photo-1664286074176-5206ee5dc878'],
  ['Premium Wallet Chain', 'Accessories', 1400, 1800, 4.5, 30, 'Simple accessory with a modern look.', 'photo-1617038220319-276d3cfab638'],
  ['Elegant Necklace', 'Accessories', 3200, 3900, 4.8, 12, 'Elegant necklace for special occasions.', 'photo-1599643478518-a784e5dc4c8f'],
  ['Classic Metal Ring', 'Accessories', 1600, 2100, 4.6, 25, 'Minimal ring with a polished finish.', 'photo-1605100804763-247f67b3557e'],
  ['Fashion Wristband', 'Accessories', 1200, 1600, 4.5, 35, 'Simple wristband for everyday outfits.', 'photo-1611591437281-460bfbe1220a'],
  ['Premium Keychain', 'Accessories', 900, 1200, 4.4, 40, 'Compact keychain with a premium look.', 'photo-1526170375885-4d8ecf77b99f'],
  ['Classic Scarf', 'Accessories', 2100, 2600, 4.7, 18, 'Soft scarf to complete your outfit.', 'photo-1572635196237-14b3f281503f'],
  ['Elegant Hair Clip Set', 'Accessories', 1100, 1500, 4.6, 28, 'Decorative hair clips for everyday styling.', 'photo-1605100804763-247f67b3557e'],

  // HOME & LIVING
  ['Modern Table Lamp', 'Home & Living', 4200, 5000, 4.8, 10, 'Modern table lamp for a cozy interior.', 'photo-1507473885765-e6ed057f782c'],
  ['Decorative Ceramic Vase', 'Home & Living', 2600, 3200, 4.7, 16, 'Decorative ceramic vase for shelves and tables.', 'photo-1578500494198-246f612d3b3d'],
  ['Minimal Wall Clock', 'Home & Living', 3100, 3700, 4.6, 14, 'Minimal wall clock for modern interiors.', 'photo-1563861826100-9cb868fdbe1c'],
  ['Soft Cushion Set', 'Home & Living', 2400, 3000, 4.7, 25, 'Comfortable cushions for your living space.', 'photo-1584100936595-c0654b55a2e2'],
  ['Premium Bedside Organizer', 'Home & Living', 1800, 2300, 4.5, 22, 'Keep everyday essentials neatly organized.', 'photo-1494438639946-1ebd1d20bf85'],
  ['Modern Photo Frame', 'Home & Living', 1300, 1700, 4.6, 30, 'Simple photo frame for home decoration.', 'photo-1513519245088-0e12902e5a38'],
  ['Scented Candle Set', 'Home & Living', 2200, 2700, 4.8, 19, 'Decorative candles for a relaxing atmosphere.', 'photo-1603006905003-be475563bc59'],
  ['Elegant Table Runner', 'Home & Living', 1700, 2200, 4.5, 17, 'Table runner for a neat dining setup.', 'photo-1600210492486-724fe5c67fb0'],
  ['Decorative Storage Basket', 'Home & Living', 2000, 2500, 4.6, 21, 'Useful storage basket with a clean design.', 'photo-1604335399105-a0c585fd81a1'],
  ['Modern Ceramic Planter', 'Home & Living', 1900, 2400, 4.7, 13, 'Stylish planter for indoor plants.', 'photo-1485955900006-10f4d324d411'],

  // BEAUTY & PERSONAL CARE
  ['Premium Skincare Set', 'Beauty & Personal Care', 3200, 3800, 4.7, 22, 'A skincare collection for your daily routine.', 'photo-1608248543803-ba4f8c70ae0b'],
  ['Hydrating Face Serum', 'Beauty & Personal Care', 1800, 2300, 4.8, 30, 'Lightweight serum for a fresh skincare routine.', 'photo-1601049541289-9b1b7bbbfe19'],
  ['Daily Face Moisturizer', 'Beauty & Personal Care', 1500, 1900, 4.6, 28, 'Everyday moisturizer with a smooth texture.', 'photo-1596462502278-27bfdc403348'],
  ['Gentle Face Cleanser', 'Beauty & Personal Care', 1200, 1600, 4.7, 35, 'Gentle cleanser for daily face washing.', 'photo-1571781926291-c477ebfd024b'],
  ['Lip Care Collection', 'Beauty & Personal Care', 900, 1200, 4.5, 40, 'Lip care products in a convenient set.', 'photo-1611930022073-b7a4ba5fcccd'],
  ['Premium Makeup Brush Set', 'Beauty & Personal Care', 2100, 2600, 4.8, 18, 'Makeup brush collection for beauty routines.', 'photo-1596462502278-27bfdc403348'],
  ['Compact Makeup Palette', 'Beauty & Personal Care', 2600, 3200, 4.7, 14, 'Compact palette with versatile shades.', 'photo-1596704017254-9b121068fb31'],
  ['Body Care Gift Set', 'Beauty & Personal Care', 2900, 3500, 4.8, 12, 'A thoughtful set for everyday body care.', 'photo-1601049541289-9b1b7bbbfe19'],
  ['Hair Care Essentials Set', 'Beauty & Personal Care', 2400, 3000, 4.6, 20, 'Hair care collection for everyday routines.', 'photo-1556229010-6c3f2c9ca5f8'],
  ['Premium Hand Cream', 'Beauty & Personal Care', 1100, 1400, 4.5, 26, 'Convenient hand cream for daily care.', 'photo-1598440947619-2c35fc9aa908'],
]


// Check that color sets do not exceed total products
if (productColors.length > productData.length) {
  throw new Error(
    `Colour data mismatch: ${productColors.length} colour sets for ${productData.length} products.`
  )
}


// Convert product data into the format used by App.jsx
const products = productData.map((item, index) => {
  const [
    name,
    category,
    price,
    oldPrice,
    rating,
    stock,
    description,
    imageId,
  ] = item

  return {
    id: index + 1,
    name,
    category,
    price,
    oldPrice,
    rating,
    stock,
    description,
    colors: (productColors[index] || []).map(col => ({
  ...col,
  image: col.image ? `https://images.unsplash.com/${col.image}?auto=format&fit=crop&w=800&q=85` : null
})),
    sizes: sizes[category] || [],
    image: `https://images.unsplash.com/${imageId}?auto=format&fit=crop&w=800&q=85`,
  }
})

export default products