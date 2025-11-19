// Sample product with dynamic variant pricing
const product = [
    {
        id: "1",
        name: "Body Wave Wig",
        basePrice: 45000,
        category: "Wigs",
        hot: false,
        description: "Premium human hair bundle, silky soft and durable.",
        images: ["../wig.jpeg", "../wig.jpeg", "../wig.jpeg"],
        variants: {
            length: [
                { name: '12"', price: 12000 },
                { name: '14"', price: 14000 },
                { name: '18"', price: 18000 },
                { name: '20"', price: 20000 },
            ],
            texture: [
                { name: "Body Wave", price: 0 },
                { name: "Bone Straight", price: 2000 },
                { name: "Deep Wave", price: 1500 },
            ],
            color: [
                { name: "Natural", price: 0 },
                { name: "Bleach Blonde", price: 3000 },
                { name: "Brown", price: 1000 },
            ],
        },
    },
    {
        id: "2",
        name: "Straight HD Closure",
        basePrice: 18000,
        category: "Closures",
        hot: false,
        description: "Premium human hair bundle, silky soft and durable.",
        images: ["../wig.jpeg", "../wig.jpeg", "../wig.jpeg"],
        variants: {
            length: [
                { name: '12"', price: 12000 },
                { name: '14"', price: 14000 },
                { name: '18"', price: 18000 },
                { name: '20"', price: 20000 },
            ],
            texture: [
                { name: "Body Wave", price: 0 },
                { name: "Bone Straight", price: 2000 },
                { name: "Deep Wave", price: 1500 },
            ],
            color: [
                { name: "Natural", price: 0 },
                { name: "Bleach Blonde", price: 3000 },
                { name: "Brown", price: 1000 },
            ],
        },
    },
    {
        id: "3",
        name: "Curly Frontal 13x4",
        basePrice: 25000,
        category: "Frontals",
        hot: false,
        description: "Premium human hair bundle, silky soft and durable.",
        images: ["../wig.jpeg", "../wig.jpeg", "../wig.jpeg"],
        variants: {
            length: [
                { name: '12"', price: 12000 },
                { name: '14"', price: 14000 },
                { name: '18"', price: 18000 },
                { name: '20"', price: 20000 },
            ],
            texture: [
                { name: "Body Wave", price: 0 },
                { name: "Bone Straight", price: 2000 },
                { name: "Deep Wave", price: 1500 },
            ],
            color: [
                { name: "Natural", price: 0 },
                { name: "Bleach Blonde", price: 3000 },
                { name: "Brown", price: 1000 },
            ],
        },
    },
    {
        id: "4",
        name: "Deep Wave Bundle",
        basePrice: 15000,
        category: "Bundles",
        hot: false,
        description: "Premium human hair bundle, silky soft and durable.",
        images: ["../wig.jpeg", "../wig.jpeg", "../wig.jpeg"],
        variants: {
            length: [
                { name: '12"', price: 12000 },
                { name: '14"', price: 14000 },
                { name: '18"', price: 18000 },
                { name: '20"', price: 20000 },
            ],
            texture: [
                { name: "Body Wave", price: 0 },
                { name: "Bone Straight", price: 2000 },
                { name: "Deep Wave", price: 1500 },
            ],
            color: [
                { name: "Natural", price: 0 },
                { name: "Bleach Blonde", price: 3000 },
                { name: "Brown", price: 1000 },
            ],
        },
    },
    {
        id: "5",
        name: "Yinka Wave Bundle",
        basePrice: 1200000,
        category: "Wigs",
        hot: true,
        description: "Premium human hair bundle, silky soft and durable.",
        images: ["../wig.jpeg", "../wig.jpeg", "../wig.jpeg"],
        variants: {
            length: [
                { name: '12"', price: 12000 },
                { name: '14"', price: 14000 },
                { name: '18"', price: 18000 },
                { name: '20"', price: 20000 },
            ],
            texture: [
                { name: "Body Wave", price: 0 },
                { name: "Bone Straight", price: 2000 },
                { name: "Deep Wave", price: 1500 },
            ],
            color: [
                { name: "Natural", price: 0 },
                { name: "Bleach Blonde", price: 3000 },
                { name: "Brown", price: 1000 },
            ],
        },
    },
];

const products = [
    {
        id: 5,
        name: "Body Wave Wig",
        price: 45000,
        category: "Wigs",
        hot: true,
        img: "./wig.jpeg",
    },
];
