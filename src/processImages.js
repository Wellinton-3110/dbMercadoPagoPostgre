import fs from 'fs';
import path from 'path';
import axios from 'axios';
import sharp from 'sharp';

const produtos = [
  {
    id: 1,
    nome: "iPhone 13",
    marca: "Apple",
    preco: 3500,
    estoque: 10,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-13.jpg",
  },
  {
    id: 2,
    nome: "iPhone 14",
    marca: "Apple",
    preco: 4200,
    estoque: 8,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-14.jpg",
  },
  {
    id: 3,
    nome: "iPhone 15",
    marca: "Apple",
    preco: 5200,
    estoque: 6,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-15.jpg",
  },
  {
    id: 4,
    nome: "iPhone SE",
    marca: "Apple",
    preco: 2800,
    estoque: 12,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/apple-iphone-se-2022.jpg",
  },

  {
    id: 5,
    nome: "Samsung Galaxy S21",
    marca: "Samsung",
    preco: 3000,
    estoque: 9,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s21.jpg",
  },
  {
    id: 6,
    nome: "Samsung Galaxy S22",
    marca: "Samsung",
    preco: 3600,
    estoque: 7,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s22.jpg",
  },
  {
    id: 7,
    nome: "Samsung Galaxy S23",
    marca: "Samsung",
    preco: 4500,
    estoque: 5,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-s23.jpg",
  },
  {
    id: 8,
    nome: "Samsung Galaxy A54",
    marca: "Samsung",
    preco: 2100,
    estoque: 15,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-a54.jpg",
  },

  {
    id: 9,
    nome: "Xiaomi Redmi Note 12",
    marca: "Xiaomi",
    preco: 1500,
    estoque: 20,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-12.jpg",
  },
  {
    id: 10,
    nome: "Xiaomi Redmi Note 13",
    marca: "Xiaomi",
    preco: 1800,
    estoque: 18,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-redmi-note-13.jpg",
  },
  {
    id: 11,
    nome: "Xiaomi Mi 11",
    marca: "Xiaomi",
    preco: 3200,
    estoque: 9,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-mi-11.jpg",
  },
  {
    id: 12,
    nome: "Xiaomi Mi 12",
    marca: "Xiaomi",
    preco: 3900,
    estoque: 6,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-12.jpg",
  },

  {
    id: 13,
    nome: "Motorola Moto G52",
    marca: "Motorola",
    preco: 1300,
    estoque: 14,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/motorola-moto-g52.jpg",
  },
  {
    id: 14,
    nome: "Motorola Moto G73",
    marca: "Motorola",
    preco: 1800,
    estoque: 11,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/motorola-moto-g73.jpg",
  },
  {
    id: 15,
    nome: "Motorola Edge 30",
    marca: "Motorola",
    preco: 2600,
    estoque: 7,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/motorola-edge-30.jpg",
  },
  {
    id: 16,
    nome: "Motorola Edge 40",
    marca: "Motorola",
    preco: 3100,
    estoque: 5,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/motorola-edge-40.jpg",
  },

  {
    id: 17,
    nome: "ASUS Zenfone 9",
    marca: "ASUS",
    preco: 3800,
    estoque: 6,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/asus-zenfone-9.jpg",
  },
  {
    id: 18,
    nome: "ASUS Zenfone 10",
    marca: "ASUS",
    preco: 4200,
    estoque: 4,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/asus-zenfone-10.jpg",
  },

  {
    id: 19,
    nome: "Realme GT Neo 3",
    marca: "Realme",
    preco: 2300,
    estoque: 9,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/realme-gt-neo-3.jpg",
  },
  {
    id: 20,
    nome: "Realme GT 2 Pro",
    marca: "Realme",
    preco: 3400,
    estoque: 6,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/realme-gt2-pro.jpg",
  },

  {
    id: 21,
    nome: "OnePlus Nord 2",
    marca: "OnePlus",
    preco: 2900,
    estoque: 8,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-nord-2.jpg",
  },
  {
    id: 22,
    nome: "OnePlus 10 Pro",
    marca: "OnePlus",
    preco: 4800,
    estoque: 5,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-10-pro.jpg",
  },

  {
    id: 23,
    nome: "Sony Xperia 5 III",
    marca: "Sony",
    preco: 4100,
    estoque: 4,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/sony-xperia-5-iii.jpg",
  },
  {
    id: 24,
    nome: "Sony Xperia 1 IV",
    marca: "Sony",
    preco: 5200,
    estoque: 3,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/sony-xperia-1-iv.jpg",
  },

  {
    id: 25,
    nome: "Nokia G60",
    marca: "Nokia",
    preco: 1600,
    estoque: 10,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/nokia-g60.jpg",
  },
  {
    id: 26,
    nome: "Nokia X30",
    marca: "Nokia",
    preco: 2800,
    estoque: 6,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/nokia-x30.jpg",
  },

  {
    id: 27,
    nome: "LG Velvet",
    marca: "LG",
    preco: 2200,
    estoque: 5,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/lg-velvet.jpg",
  },
  {
    id: 28,
    nome: "LG Wing",
    marca: "LG",
    preco: 3700,
    estoque: 3,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/lg-wing.jpg",
  },

  {
    id: 29,
    nome: "Huawei P40",
    marca: "Huawei",
    preco: 3500,
    estoque: 6,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/huawei-p40.jpg",
  },
  {
    id: 30,
    nome: "Huawei Mate 40",
    marca: "Huawei",
    preco: 4800,
    estoque: 4,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/huawei-mate-40.jpg",
  },

  {
    id: 31,
    nome: "Google Pixel 6",
    marca: "Google",
    preco: 3900,
    estoque: 7,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-6.jpg",
  },
  {
    id: 32,
    nome: "Google Pixel 7",
    marca: "Google",
    preco: 4500,
    estoque: 6,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-7.jpg",
  },
  {
    id: 33,
    nome: "Google Pixel 8",
    marca: "Google",
    preco: 5200,
    estoque: 4,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8.jpg",
  },
  {
    id: 34,
    nome: "Google Pixel 8 Pro",
    marca: "Google",
    preco: 5800,
    estoque: 3,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/google-pixel-8-pro.jpg",
  },

  {
    id: 35,
    nome: "Samsung Galaxy Z Flip 5",
    marca: "Samsung",
    preco: 6200,
    estoque: 5,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-flip5.jpg",
  },
  {
    id: 36,
    nome: "Samsung Galaxy Z Fold 5",
    marca: "Samsung",
    preco: 8200,
    estoque: 2,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/samsung-galaxy-z-fold5.jpg",
  },

  {
    id: 37,
    nome: "Xiaomi 13 Pro",
    marca: "Xiaomi",
    preco: 5200,
    estoque: 4,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-13-pro.jpg",
  },
  {
    id: 38,
    nome: "Xiaomi 14",
    marca: "Xiaomi",
    preco: 4800,
    estoque: 6,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/xiaomi-14.jpg",
  },

  {
    id: 39,
    nome: "Motorola Razr 40",
    marca: "Motorola",
    preco: 5400,
    estoque: 3,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/motorola-razr-40.jpg",
  },
  {
    id: 40,
    nome: "Motorola Razr 40 Ultra",
    marca: "Motorola",
    preco: 6900,
    estoque: 2,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/motorola-razr-40-ultra.jpg",
  },

  {
    id: 41,
    nome: "ASUS ROG Phone 7",
    marca: "ASUS",
    preco: 6100,
    estoque: 3,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/asus-rog-phone-7.jpg",
  },
  {
    id: 42,
    nome: "ASUS ROG Phone 8",
    marca: "ASUS",
    preco: 6800,
    estoque: 2,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/asus-rog-phone-8.jpg",
  },

  {
    id: 43,
    nome: "OnePlus 11",
    marca: "OnePlus",
    preco: 4700,
    estoque: 4,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-11.jpg",
  },
  {
    id: 44,
    nome: "OnePlus 12",
    marca: "OnePlus",
    preco: 5200,
    estoque: 3,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/oneplus-12.jpg",
  },

  {
    id: 45,
    nome: "Sony Xperia 1 V",
    marca: "Sony",
    preco: 6400,
    estoque: 2,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/sony-xperia-1-v.jpg",
  },

  {
    id: 46,
    nome: "Realme GT 5 Pro",
    marca: "Realme",
    preco: 4200,
    estoque: 5,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/realme-gt5-pro.jpg",
  },

  {
    id: 47,
    nome: "Huawei P60 Pro",
    marca: "Huawei",
    preco: 5900,
    estoque: 3,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/huawei-p60-pro.jpg",
  },

  {
    id: 48,
    nome: "Honor Magic 6 Pro",
    marca: "Honor",
    preco: 6100,
    estoque: 4,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/honor-magic6-pro.jpg",
  },

  {
    id: 49,
    nome: "Infinix Zero Ultra",
    marca: "Infinix",
    preco: 2600,
    estoque: 7,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/infinix-zero-ultra.jpg",
  },

  {
    id: 50,
    nome: "Tecno Phantom X2 Pro",
    marca: "Tecno",
    preco: 3900,
    estoque: 4,
    imagem: "https://fdn2.gsmarena.com/vv/bigpic/tecno-phantom-x2-pro.jpg",
  },
];

async function downloadImage(url, filepath) {
  try {
    const response = await axios.get(url, { responseType: 'arraybuffer', timeout: 10000 });
    await sharp(response.data).png().toFile(filepath);
    return true; // Sucesso
  } catch (error) {
    console.log(`Falhou ao baixar ${url}: ${error.message}`);
    return false; // Falha
  }
}

async function process() {
  const updatedProdutos = [];
  for (const produto of produtos) {
    const { id, nome, marca, preco, estoque, imagem: url } = produto;
    const sanitizedNome = nome.replace(/[^a-zA-Z0-9]/g, '_');
    const dir = path.join('img', marca);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    const filepath = path.join(dir, `${sanitizedNome}.png`);
    const success = await downloadImage(url, filepath);
    if (success) {
      updatedProdutos.push({
        nome,
        marca,
        preco,
        estoque,
        imagem: filepath.replace(/\\/g, '/')
      });
    }
  }
  console.log(JSON.stringify(updatedProdutos, null, 2));
}

process().catch(console.error);