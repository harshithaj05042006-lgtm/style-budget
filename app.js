// Application State
const appState = {
    currentBudget: 0,
    currentOccasion: '',
    currentMood: '',
    favorites: [],
    outfitDatabase: {}
};

// Real Fashion Outfit Database with Unsplash Images - EXPANDED!
const outfitDatabase = {
    college_casual: [
        {
            id: 'college_casual_1',
            name: 'Campus Cool',
            image: 'https://images.unsplash.com/photo-1523381210434-271e8be1f52b?w=800&q=80',
            description: 'Perfect everyday college look with comfort and style',
            detailedDescription: 'This versatile outfit combines comfort with style. The graphic tee adds personality while the classic denim keeps it timeless. Perfect for lectures, library sessions, and casual hangouts.',
            items: [
                { name: 'Graphic T-Shirt', price: 599, details: 'Cotton blend, multiple colors' },
                { name: 'Denim Jeans', price: 1299, details: 'Slim fit, stretch fabric' },
                { name: 'Canvas Sneakers', price: 899, details: 'Comfortable sole, breathable' },
                { name: 'Backpack', price: 799, details: 'Laptop compartment, water-resistant' }
            ],
            totalCost: 3596,
            styleScore: 85
        },
        {
            id: 'college_casual_2',
            name: 'Smart Casual',
            image: 'https://images.unsplash.com/photo-1490367532201-b9bc1dc483f6?w=800&q=80',
            description: 'Elevated casual look for presentations and group projects',
            detailedDescription: 'Step up your college game with this smart casual ensemble. Perfect for presentations, meetings with professors, or when you want to look more polished.',
            items: [
                { name: 'Polo Shirt', price: 799, details: 'Pique cotton, classic fit' },
                { name: 'Chino Pants', price: 1499, details: 'Tailored fit, wrinkle-resistant' },
                { name: 'Loafers', price: 1199, details: 'Leather upper, cushioned insole' },
                { name: 'Messenger Bag', price: 999, details: 'Canvas material, adjustable strap' }
            ],
            totalCost: 4496,
            styleScore: 88
        },
        {
            id: 'college_casual_3',
            name: 'Athleisure Vibe',
            image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
            description: 'Sporty and comfortable for active campus days',
            detailedDescription: 'Blend fitness and fashion with this athleisure look. Ideal for gym sessions, sports activities, or just a comfortable day on campus.',
            items: [
                { name: 'Hoodie', price: 1299, details: 'Fleece lined, kangaroo pocket' },
                { name: 'Joggers', price: 999, details: 'Tapered fit, elastic waistband' },
                { name: 'Sports Shoes', price: 1499, details: 'Running sole, mesh upper' },
                { name: 'Gym Bag', price: 699, details: 'Separate shoe compartment' }
            ],
            totalCost: 4496,
            styleScore: 82
        },
        {
            id: 'college_casual_4',
            name: 'Denim Days',
            image: 'https://images.unsplash.com/photo-1434389677669-e08b4cac3105?w=800&q=80',
            description: 'Classic denim-on-denim with modern twist',
            detailedDescription: 'Master the art of double denim with this carefully balanced outfit. Different washes prevent it from looking too matchy.',
            items: [
                { name: 'Denim Shirt', price: 1199, details: 'Light wash, button-down' },
                { name: 'Dark Jeans', price: 1399, details: 'Dark indigo, regular fit' },
                { name: 'White Sneakers', price: 1299, details: 'Leather, minimalist design' },
                { name: 'Canvas Tote', price: 599, details: 'Eco-friendly, spacious' }
            ],
            totalCost: 4496,
            styleScore: 84
        },
        {
            id: 'college_casual_5',
            name: 'Layered Look',
            image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&q=80',
            description: 'Stylish layers for changing weather',
            detailedDescription: 'Perfect for unpredictable weather. Layer up or down as needed while maintaining style throughout the day.',
            items: [
                { name: 'Basic Tee', price: 499, details: 'Crew neck, soft cotton' },
                { name: 'Flannel Shirt', price: 999, details: 'Plaid pattern, button-up' },
                { name: 'Jeans', price: 1299, details: 'Classic blue, comfortable' },
                { name: 'Sneakers', price: 1199, details: 'Casual style, durable' }
            ],
            totalCost: 3996,
            styleScore: 83
        },
        {
            id: 'college_casual_6',
            name: 'Minimalist Chic',
            image: 'https://images.unsplash.com/photo-1469334031218-e382a71b716b?w=800&q=80',
            description: 'Clean lines and neutral tones',
            detailedDescription: 'Less is more with this minimalist approach. Neutral colors and simple silhouettes create an effortlessly cool vibe.',
            items: [
                { name: 'White Tee', price: 599, details: 'Premium cotton, relaxed fit' },
                { name: 'Black Jeans', price: 1499, details: 'Skinny fit, stretch denim' },
                { name: 'Slip-on Shoes', price: 999, details: 'Canvas, easy wear' },
                { name: 'Minimal Backpack', price: 899, details: 'Sleek design, functional' }
            ],
            totalCost: 3996,
            styleScore: 86
        }
    ],
    college_trendy: [
        {
            id: 'college_trendy_1',
            name: 'Streetwear Style',
            image: 'https://images.unsplash.com/photo-1509631179647-0177331693ae?w=800&q=80',
            description: 'Urban streetwear with bold fashion statements',
            detailedDescription: 'Make a statement with this bold streetwear ensemble. Oversized silhouettes and trendy sneakers define modern urban fashion.',
            items: [
                { name: 'Oversized T-Shirt', price: 899, details: 'Dropped shoulders, graphic print' },
                { name: 'Ripped Jeans', price: 1799, details: 'Distressed details, slim fit' },
                { name: 'High-Top Sneakers', price: 2499, details: 'Limited edition, premium' },
                { name: 'Chain Necklace', price: 599, details: 'Stainless steel, adjustable' }
            ],
            totalCost: 5796,
            styleScore: 92
        },
        {
            id: 'college_trendy_2',
            name: 'Denim Dreams',
            image: 'https://images.unsplash.com/photo-1542272604-787c3835535d?w=800&q=80',
            description: 'Classic denim with modern trendy touches',
            detailedDescription: 'Timeless denim jacket paired with contemporary pieces. This look never goes out of style and works for any season.',
            items: [
                { name: 'Denim Jacket', price: 1999, details: 'Classic blue, button-front' },
                { name: 'Black Jeans', price: 1599, details: 'Skinny fit, stretch' },
                { name: 'Chelsea Boots', price: 2799, details: 'Leather, elastic sides' },
                { name: 'Beanie', price: 399, details: 'Knit fabric, warm' }
            ],
            totalCost: 6796,
            styleScore: 90
        },
        {
            id: 'college_trendy_3',
            name: 'Bomber Jacket Cool',
            image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?w=800&q=80',
            description: 'Trendy bomber jacket with street style',
            detailedDescription: 'The bomber jacket is back and better than ever. Pair it with cargo pants for the ultimate street-ready look.',
            items: [
                { name: 'Bomber Jacket', price: 2499, details: 'Olive green, zip-front' },
                { name: 'Cargo Pants', price: 1999, details: 'Multiple pockets, tapered' },
                { name: 'Chunky Sneakers', price: 2999, details: 'Dad shoe style, comfortable' },
                { name: 'Crossbody Bag', price: 1299, details: 'Nylon, adjustable strap' }
            ],
            totalCost: 8796,
            styleScore: 91
        },
        {
            id: 'college_trendy_4',
            name: 'Vintage Vibes',
            image: 'https://images.unsplash.com/photo-1479064555552-3ef4979f8908?w=800&q=80',
            description: 'Retro-inspired trendy outfit',
            detailedDescription: 'Channel vintage aesthetics with modern fits. This retro-inspired look is perfect for standing out on campus.',
            items: [
                { name: 'Vintage Tee', price: 799, details: 'Faded print, soft cotton' },
                { name: 'Mom Jeans', price: 1699, details: 'High-waisted, relaxed fit' },
                { name: 'Platform Sneakers', price: 2299, details: 'Retro style, chunky sole' },
                { name: 'Bucket Hat', price: 499, details: 'Cotton twill, reversible' }
            ],
            totalCost: 5296,
            styleScore: 88
        },
        {
            id: 'college_trendy_5',
            name: 'Monochrome Magic',
            image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800&q=80',
            description: 'All-black trendy ensemble',
            detailedDescription: 'Master the art of monochrome dressing. All-black everything creates a sleek, sophisticated street style.',
            items: [
                { name: 'Black Hoodie', price: 1399, details: 'Oversized fit, soft fleece' },
                { name: 'Black Jeans', price: 1599, details: 'Slim fit, black denim' },
                { name: 'Black Sneakers', price: 2499, details: 'All-black design, premium' },
                { name: 'Black Cap', price: 599, details: 'Snapback, embroidered' }
            ],
            totalCost: 6096,
            styleScore: 89
        },
        {
            id: 'college_trendy_6',
            name: 'Color Pop',
            image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80',
            description: 'Bright colors and bold patterns',
            detailedDescription: 'Don\'t be afraid of color! This vibrant outfit showcases your confident personality and fashion-forward thinking.',
            items: [
                { name: 'Colorblock Hoodie', price: 1599, details: 'Multi-color, cotton blend' },
                { name: 'White Jeans', price: 1699, details: 'Clean white, slim fit' },
                { name: 'Colorful Sneakers', price: 2699, details: 'Rainbow design, limited' },
                { name: 'Neon Backpack', price: 999, details: 'Bright color, waterproof' }
            ],
            totalCost: 6996,
            styleScore: 87
        }
    ],
    party_classy: [
        {
            id: 'party_classy_1',
            name: 'Elegant Evening',
            image: 'https://images.unsplash.com/photo-1539008835657-9e8e9680c956?w=800&q=80',
            description: 'Sophisticated and elegant for upscale parties',
            detailedDescription: 'Exude elegance with this refined ensemble. Perfect for cocktail parties, formal dinners, and upscale social events.',
            items: [
                { name: 'Silk Shirt', price: 2499, details: 'Pure silk, button-down' },
                { name: 'Dress Pants', price: 2999, details: 'Wool blend, tailored' },
                { name: 'Oxford Shoes', price: 3499, details: 'Leather, cap-toe' },
                { name: 'Watch', price: 4999, details: 'Stainless steel, elegant' }
            ],
            totalCost: 13996,
            styleScore: 95
        },
        {
            id: 'party_classy_2',
            name: 'Blazer Elegance',
            image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?w=800&q=80',
            description: 'Sharp blazer look for sophisticated gatherings',
            detailedDescription: 'A well-fitted blazer is your secret weapon. This classic combination works for any upscale occasion.',
            items: [
                { name: 'Blazer', price: 4999, details: 'Navy blue, two-button' },
                { name: 'Chinos', price: 2499, details: 'Slim fit, pressed' },
                { name: 'Loafers', price: 2999, details: 'Leather, penny style' },
                { name: 'Leather Belt', price: 1499, details: 'Italian leather, buckle' }
            ],
            totalCost: 11996,
            styleScore: 93
        },
        {
            id: 'party_classy_3',
            name: 'Black Tie Ready',
            image: 'https://images.unsplash.com/photo-1617127365659-c47fa864d8bc?w=800&q=80',
            description: 'Formal black tie ensemble',
            detailedDescription: 'When the invitation says black tie, this is your go-to. Timeless elegance meets modern sophistication.',
            items: [
                { name: 'Tuxedo Shirt', price: 2999, details: 'White, French cuffs' },
                { name: 'Tuxedo Pants', price: 3999, details: 'Black, satin stripe' },
                { name: 'Patent Shoes', price: 4499, details: 'Glossy finish, formal' },
                { name: 'Bow Tie', price: 999, details: 'Silk, pre-tied' }
            ],
            totalCost: 12496,
            styleScore: 97
        },
        {
            id: 'party_classy_4',
            name: 'Velvet Touch',
            image: 'https://images.unsplash.com/photo-1594938291221-94f18cbb5660?w=800&q=80',
            description: 'Luxurious velvet blazer ensemble',
            detailedDescription: 'Add texture and luxury with velvet. This rich fabric elevates any party look to premium status.',
            items: [
                { name: 'Velvet Blazer', price: 5999, details: 'Burgundy, soft velvet' },
                { name: 'Black Pants', price: 2999, details: 'Dress pants, tailored' },
                { name: 'Dress Shoes', price: 3999, details: 'Leather, polished' },
                { name: 'Pocket Square', price: 599, details: 'Silk, folded' }
            ],
            totalCost: 13596,
            styleScore: 94
        },
        {
            id: 'party_classy_5',
            name: 'Turtleneck Sophistication',
            image: 'https://images.unsplash.com/photo-1488161628813-04466f872be2?w=800&q=80',
            description: 'Modern turtleneck with blazer',
            detailedDescription: 'Skip the shirt and tie for this contemporary take on formal wear. The turtleneck adds modern edge to classic elegance.',
            items: [
                { name: 'Turtleneck', price: 1999, details: 'Merino wool, black' },
                { name: 'Dress Pants', price: 2999, details: 'Charcoal, wool' },
                { name: 'Derby Shoes', price: 3999, details: 'Leather, formal' },
                { name: 'Blazer', price: 4999, details: 'Charcoal, fitted' }
            ],
            totalCost: 13996,
            styleScore: 92
        },
        {
            id: 'party_classy_6',
            name: 'Three-Piece Power',
            image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?w=800&q=80',
            description: 'Complete three-piece suit',
            detailedDescription: 'The ultimate power move. A three-piece suit commands respect and admiration at any formal event.',
            items: [
                { name: 'Suit Jacket', price: 5999, details: 'Navy, two-button' },
                { name: 'Vest', price: 2999, details: 'Matching, five-button' },
                { name: 'Suit Pants', price: 3499, details: 'Matching, tailored' },
                { name: 'Tie', price: 1299, details: 'Silk, patterned' }
            ],
            totalCost: 13796,
            styleScore: 96
        }
    ],
    party_trendy: [
        {
            id: 'party_trendy_1',
            name: 'Night Out',
            image: 'https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=800&q=80',
            description: 'Bold and trendy for unforgettable nights',
            detailedDescription: 'Turn heads with this bold party look. Perfect for clubs, concerts, and nights you want to remember.',
            items: [
                { name: 'Printed Shirt', price: 1999, details: 'Bold pattern, slim fit' },
                { name: 'Slim Jeans', price: 2299, details: 'Black, stretch denim' },
                { name: 'Dress Sneakers', price: 2999, details: 'Leather, minimalist' },
                { name: 'Sunglasses', price: 1999, details: 'Designer style, UV protection' }
            ],
            totalCost: 9296,
            styleScore: 89
        },
        {
            id: 'party_trendy_2',
            name: 'Leather Edge',
            image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&q=80',
            description: 'Edgy leather jacket look for party vibes',
            detailedDescription: 'The leather jacket is the ultimate party piece. Add edge and attitude to any night out.',
            items: [
                { name: 'Leather Jacket', price: 5999, details: 'Genuine leather, zip-front' },
                { name: 'Black Jeans', price: 1999, details: 'Slim fit, black wash' },
                { name: 'Boots', price: 3999, details: 'Combat style, leather' },
                { name: 'Chain Bracelet', price: 799, details: 'Silver, chunky' }
            ],
            totalCost: 12796,
            styleScore: 94
        },
        {
            id: 'party_trendy_3',
            name: 'Satin Nights',
            image: 'https://images.unsplash.com/photo-1492447166138-50c3889fccb1?w=800&q=80',
            description: 'Luxe satin shirt for party glamour',
            detailedDescription: 'Shine bright with satin. This luxurious fabric catches the light and all the attention.',
            items: [
                { name: 'Satin Shirt', price: 2499, details: 'Burgundy, shiny finish' },
                { name: 'Leather Pants', price: 3999, details: 'Faux leather, fitted' },
                { name: 'Platform Shoes', price: 2799, details: 'Chunky sole, trendy' },
                { name: 'Statement Ring', price: 999, details: 'Gold-plated, bold' }
            ],
            totalCost: 10296,
            styleScore: 91
        },
        {
            id: 'party_trendy_4',
            name: 'Neon Nights',
            image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80',
            description: 'Bold neon accents for club vibes',
            detailedDescription: 'Stand out in the crowd with neon accents. Perfect for electronic music events and nightclubs.',
            items: [
                { name: 'Black Tee', price: 799, details: 'Basic black, fitted' },
                { name: 'Black Jeans', price: 1999, details: 'Skinny fit, stretch' },
                { name: 'Neon Sneakers', price: 2999, details: 'Bright accents, comfortable' },
                { name: 'Neon Accessories', price: 699, details: 'Bracelet and chain set' }
            ],
            totalCost: 6496,
            styleScore: 86
        },
        {
            id: 'party_trendy_5',
            name: 'Metallic Magic',
            image: 'https://images.unsplash.com/photo-1519764622345-23439dd774f7?w=800&q=80',
            description: 'Futuristic metallic party look',
            detailedDescription: 'Embrace the future with metallic fabrics. This avant-garde look is perfect for fashion-forward parties.',
            items: [
                { name: 'Metallic Jacket', price: 3999, details: 'Silver, reflective' },
                { name: 'Black Pants', price: 1999, details: 'Slim fit, modern' },
                { name: 'Metallic Shoes', price: 2999, details: 'Chrome finish, unique' },
                { name: 'Chain Necklace', price: 899, details: 'Chunky, silver' }
            ],
            totalCost: 9896,
            styleScore: 90
        },
        {
            id: 'party_trendy_6',
            name: 'Sequin Sparkle',
            image: 'https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=800&q=80',
            description: 'Sparkle and shine with sequins',
            detailedDescription: 'When you want to literally sparkle, sequins are your answer. Perfect for New Year\'s and special celebrations.',
            items: [
                { name: 'Sequin Blazer', price: 4999, details: 'Black sequins, fitted' },
                { name: 'Black Pants', price: 2499, details: 'Dress pants, tailored' },
                { name: 'Patent Shoes', price: 3499, details: 'Glossy black, formal' },
                { name: 'Cufflinks', price: 1299, details: 'Silver, elegant' }
            ],
            totalCost: 12296,
            styleScore: 93
        }
    ],
    interview_formal: [
        {
            id: 'interview_formal_1',
            name: 'Professional Power',
            image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&q=80',
            description: 'Classic formal attire for important interviews',
            items: [
                { name: 'White Dress Shirt', price: 1999 },
                { name: 'Suit Pants', price: 3499 },
                { name: 'Oxford Shoes', price: 3999 },
                { name: 'Leather Portfolio', price: 2499 }
            ],
            totalCost: 11996,
            styleScore: 96
        },
        {
            id: 'interview_formal_2',
            name: 'Executive Look',
            image: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&q=80',
            description: 'Complete suit ensemble for corporate interviews',
            items: [
                { name: 'Suit Jacket', price: 5999 },
                { name: 'Dress Pants', price: 3999 },
                { name: 'Brogues', price: 4499 },
                { name: 'Briefcase', price: 3999 }
            ],
            totalCost: 18496,
            styleScore: 98
        }
    ],
    interview_classy: [
        {
            id: 'interview_classy_1',
            name: 'Business Casual',
            image: 'https://images.unsplash.com/photo-1500917293891-ef795e70e1f6?w=800&q=80',
            description: 'Smart business casual for modern workplaces',
            items: [
                { name: 'Blazer', price: 4499 },
                { name: 'Dress Pants', price: 2999 },
                { name: 'Loafers', price: 2999 },
                { name: 'Leather Watch', price: 3999 }
            ],
            totalCost: 14496,
            styleScore: 94
        }
    ],
    casual_casual: [
        {
            id: 'casual_casual_1',
            name: 'Weekend Comfort',
            image: 'https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?w=800&q=80',
            description: 'Relaxed and comfortable for casual outings',
            items: [
                { name: 'T-Shirt', price: 499 },
                { name: 'Shorts', price: 799 },
                { name: 'Flip Flops', price: 399 },
                { name: 'Cap', price: 499 }
            ],
            totalCost: 2196,
            styleScore: 78
        },
        {
            id: 'casual_casual_2',
            name: 'Everyday Easy',
            image: 'https://images.unsplash.com/photo-1492447166138-50c3889fccb1?w=800&q=80',
            description: 'Simple and stylish for daily activities',
            items: [
                { name: 'Henley Shirt', price: 799 },
                { name: 'Jeans', price: 1299 },
                { name: 'Sneakers', price: 1499 },
                { name: 'Tote Bag', price: 699 }
            ],
            totalCost: 4296,
            styleScore: 82
        }
    ],
    casual_trendy: [
        {
            id: 'casual_trendy_1',
            name: 'Street Style',
            image: 'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?w=800&q=80',
            description: 'Trendy casual look for social outings',
            items: [
                { name: 'Crop Top', price: 899 },
                { name: 'High-Waist Jeans', price: 1799 },
                { name: 'Platform Sandals', price: 1999 },
                { name: 'Mini Bag', price: 1299 }
            ],
            totalCost: 5996,
            styleScore: 87
        },
        {
            id: 'casual_trendy_2',
            name: 'Urban Chic',
            image: 'https://images.unsplash.com/photo-1487222477894-8943e31ef7b2?w=800&q=80',
            description: 'Modern urban style for city adventures',
            items: [
                { name: 'Windbreaker', price: 1999 },
                { name: 'Track Pants', price: 1499 },
                { name: 'Retro Sneakers', price: 2499 },
                { name: 'Fanny Pack', price: 899 }
            ],
            totalCost: 6896,
            styleScore: 85
        }
    ]
};

// Style Tips Database
const styleTips = {
    college: {
        casual: "For college, comfort is key! Choose breathable fabrics and versatile pieces that can mix and match easily throughout the week.",
        trendy: "Express your personality with bold streetwear! Layer your outfits and don't be afraid to experiment with unique accessories."
    },
    party: {
        classy: "For upscale parties, invest in quality pieces. A well-fitted blazer or elegant dress can be styled multiple ways for different events.",
        trendy: "Stand out with statement pieces! Bold patterns, leather jackets, or unique accessories can transform your party look."
    },
    interview: {
        formal: "First impressions matter! Stick to neutral colors like navy, gray, or black. Ensure your clothes are well-pressed and fit perfectly.",
        classy: "Business casual is about balance. Pair a blazer with chinos for a professional yet approachable look."
    },
    casual: {
        casual: "Casual doesn't mean sloppy! Choose clean, well-fitted basics that look effortless but put-together.",
        trendy: "Add personality with accessories! A cool cap, interesting socks, or unique bag can make a basic outfit memorable."
    }
};

// Budget Allocation Rules
const budgetRules = {
    college: { top: 30, bottom: 30, footwear: 25, accessories: 15 },
    party: { top: 35, bottom: 30, footwear: 20, accessories: 15 },
    interview: { top: 35, bottom: 35, footwear: 20, accessories: 10 },
    casual: { top: 25, bottom: 30, footwear: 30, accessories: 15 }
};

// Initialize App
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    // Load favorites from localStorage
    loadFavorites();
    
    // Set up form submission
    const form = document.getElementById('input-form');
    if (form) {
        form.addEventListener('submit', handleFormSubmit);
    }
    
    // Set up navigation
    initializeNavigation();
    
    // Render favorites on load
    renderFavorites();
    
    console.log('StyleBudget initialized successfully!');
}

function initializeNavigation() {
    const navLinks = document.querySelectorAll('.nav-link');
    
    navLinks.forEach(link => {
        link.addEventListener('click', function(e) {
            e.preventDefault();
            
            navLinks.forEach(l => l.classList.remove('active'));
            this.classList.add('active');
            
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });
    
    // Update active nav on scroll
    window.addEventListener('scroll', updateActiveNavLink);
}

function updateActiveNavLink() {
    const sections = document.querySelectorAll('.section');
    const navLinks = document.querySelectorAll('.nav-link');
    
    let currentSection = '';
    
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        if (window.pageYOffset >= sectionTop - 150) {
            currentSection = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSection}`) {
            link.classList.add('active');
        }
    });
}

function handleFormSubmit(event) {
    event.preventDefault();
    
    // Get form values
    const budget = parseFloat(document.getElementById('budget-input').value);
    const occasion = document.getElementById('occasion-select').value;
    const mood = document.getElementById('mood-select').value;
    const errorMessage = document.getElementById('error-message');
    
    // Validate inputs
    if (!budget || budget <= 0) {
        errorMessage.textContent = '⚠️ Please enter a valid budget amount';
        return;
    }
    
    if (!occasion) {
        errorMessage.textContent = '⚠️ Please select an occasion';
        return;
    }
    
    if (!mood) {
        errorMessage.textContent = '⚠️ Please select a mood';
        return;
    }
    
    // Clear error
    errorMessage.textContent = '';
    
    // Store current selection
    appState.currentBudget = budget;
    appState.currentOccasion = occasion;
    appState.currentMood = mood;
    
    // Generate and display recommendations
    generateRecommendations(budget, occasion, mood);
    
    // Scroll to results
    setTimeout(() => {
        document.getElementById('results-section').scrollIntoView({ behavior: 'smooth' });
    }, 100);
}

function generateRecommendations(budget, occasion, mood) {
    // Get outfits for this combination
    const key = `${occasion}_${mood}`;
    let outfits = outfitDatabase[key] || [];
    
    // If no exact match, try just occasion
    if (outfits.length === 0) {
        for (const dbKey in outfitDatabase) {
            if (dbKey.startsWith(occasion)) {
                outfits = outfits.concat(outfitDatabase[dbKey]);
            }
        }
    }
    
    // Filter by budget
    outfits = outfits.filter(outfit => outfit.totalCost <= budget);
    
    // If still no outfits, show all for occasion
    if (outfits.length === 0) {
        for (const dbKey in outfitDatabase) {
            if (dbKey.startsWith(occasion)) {
                outfits = outfits.concat(outfitDatabase[dbKey]);
            }
        }
    }
    
    // Show results section
    document.getElementById('results-section').style.display = 'block';
    
    // Render components
    renderStyleTip(occasion, mood);
    renderBudgetBreakdown(budget, occasion);
    renderOutfits(outfits);
}

function renderStyleTip(occasion, mood) {
    const container = document.getElementById('style-tips');
    const tip = styleTips[occasion]?.[mood] || styleTips[occasion]?.casual || "Dress confidently and express your unique style!";
    
    container.innerHTML = `
        <h3>💡 Style Tip of the Day</h3>
        <p>${tip}</p>
    `;
}

function renderBudgetBreakdown(budget, occasion) {
    const container = document.getElementById('budget-breakdown');
    const rules = budgetRules[occasion] || budgetRules.casual;
    
    const categories = [
        { name: 'Top', icon: '👕', percentage: rules.top },
        { name: 'Bottom', icon: '👖', percentage: rules.bottom },
        { name: 'Footwear', icon: '👟', percentage: rules.footwear },
        { name: 'Accessories', icon: '👜', percentage: rules.accessories }
    ];
    
    let html = '<h3>💰 Budget Allocation</h3><div class="budget-categories">';
    
    categories.forEach(cat => {
        const amount = Math.round(budget * cat.percentage / 100);
        html += `
            <div class="budget-category">
                <div class="category-header">
                    <span class="category-icon">${cat.icon}</span>
                    <span class="category-name">${cat.name}</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${cat.percentage}%"></div>
                </div>
                <div class="category-amount">
                    <span class="amount">₹${amount}</span>
                    <span class="percentage">${cat.percentage}%</span>
                </div>
            </div>
        `;
    });
    
    html += '</div>';
    container.innerHTML = html;
}

function renderOutfits(outfits) {
    const container = document.getElementById('outfit-recommendations');
    
    if (outfits.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <p>No outfits found within your budget. Try increasing your budget or selecting different options.</p>
            </div>
        `;
        return;
    }
    
    let html = '';
    outfits.forEach(outfit => {
        const isFav = appState.favorites.some(f => f.id === outfit.id);
        html += `
            <div class="outfit-card">
                <img src="${outfit.image}" alt="${outfit.name}" class="outfit-image">
                <div class="outfit-content">
                    <div class="outfit-header">
                        <h3>${outfit.name}</h3>
                        <button class="btn-like" onclick="toggleFavorite('${outfit.id}')" title="${isFav ? 'Remove from' : 'Add to'} favorites">
                            ${isFav ? '❤️' : '🤍'}
                        </button>
                    </div>
                    <p class="outfit-description">${outfit.description}</p>
                    <div class="outfit-items">
                        ${outfit.items.map(item => `
                            <div class="outfit-item">
                                <span class="item-name">${item.name}</span>
                                <span class="item-price">₹${item.price}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="outfit-footer">
                        <span class="total-cost">₹${outfit.totalCost}</span>
                        <span class="style-score">${outfit.styleScore}/100</span>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}

function toggleFavorite(outfitId) {
    // Find outfit in database
    let outfit = null;
    for (const key in outfitDatabase) {
        outfit = outfitDatabase[key].find(o => o.id === outfitId);
        if (outfit) break;
    }
    
    if (!outfit) return;
    
    // Check if already in favorites
    const index = appState.favorites.findIndex(f => f.id === outfitId);
    
    if (index >= 0) {
        // Remove from favorites
        appState.favorites.splice(index, 1);
    } else {
        // Add to favorites
        appState.favorites.push(outfit);
    }
    
    // Save to localStorage
    saveFavorites();
    
    // Re-render both sections
    if (appState.currentBudget > 0) {
        generateRecommendations(appState.currentBudget, appState.currentOccasion, appState.currentMood);
    }
    renderFavorites();
}

function saveFavorites() {
    try {
        localStorage.setItem('stylebudget_favorites', JSON.stringify(appState.favorites));
    } catch (e) {
        console.error('Failed to save favorites:', e);
    }
}

function loadFavorites() {
    try {
        const saved = localStorage.getItem('stylebudget_favorites');
        if (saved) {
            appState.favorites = JSON.parse(saved);
        }
    } catch (e) {
        console.error('Failed to load favorites:', e);
        appState.favorites = [];
    }
}

function renderFavorites() {
    const container = document.getElementById('favorites-grid');
    
    if (appState.favorites.length === 0) {
        container.innerHTML = `
            <div class="empty-state">
                <span class="empty-icon">💝</span>
                <p>No favorites yet. Start exploring outfits!</p>
                <a href="#recommendations" class="btn-secondary">Browse Outfits</a>
            </div>
        `;
        return;
    }
    
    let html = '';
    appState.favorites.forEach(outfit => {
        html += `
            <div class="outfit-card">
                <img src="${outfit.image}" alt="${outfit.name}" class="outfit-image">
                <div class="outfit-content">
                    <div class="outfit-header">
                        <h3>${outfit.name}</h3>
                        <button class="btn-like" onclick="toggleFavorite('${outfit.id}')" title="Remove from favorites">
                            ❤️
                        </button>
                    </div>
                    <p class="outfit-description">${outfit.description}</p>
                    <div class="outfit-items">
                        ${outfit.items.map(item => `
                            <div class="outfit-item">
                                <span class="item-name">${item.name}</span>
                                <span class="item-price">₹${item.price}</span>
                            </div>
                        `).join('')}
                    </div>
                    <div class="outfit-footer">
                        <span class="total-cost">₹${outfit.totalCost}</span>
                        <span class="style-score">${outfit.styleScore}/100</span>
                    </div>
                </div>
            </div>
        `;
    });
    
    container.innerHTML = html;
}
