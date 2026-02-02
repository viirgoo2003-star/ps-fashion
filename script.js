const products = {
    1: {
        name: "Arden Blue Stripe Set",
        img: "images/dress6.png",
        desc: "Setelan wanita dengan motif garis (stripe) berbahan katun premium yang adem dan ringan. Terdiri dari atasan kemeja lengan panjang dan rok mini, memberikan kesan fresh, youthful, dan modern. Cocok untuk tampilan santai tapi tetap stylish.",
        prices: {
      S: 100000,
      M: 115000,
      L: 130000,
      XL: 150000
    }
    },
    2: {
        name: "Cherry Blossom Vintage Dress",
        img: "images/dress9.png",
        desc: "Dress panjang bernuansa vintage ini menggunakan bahan katun premium/linen mix yang ringan dan nyaman, dengan jatuhan rok yang flowy dan anggun. Motif cherry yang unik memberi karakter manis dan artsy, dipadukan dengan potongan tali bahu yang feminin serta detail kancing di bagian depan. Desainnya menciptakan kesan elegan klasik namun tetap lembut, cocok untuk kamu yang ingin tampil beda dan berkelas. Dress ini ideal dikenakan untuk acara semi-formal, dinner, pesta kecil, maupun photoshoot, terutama jika dipadukan dengan sepatu hak dan aksesori minimalis.",
        prices: {
      S: 200000,
      M: 215000,
      L: 230000,
      XL: 250000
    }
    },
    3: {
        name: "Elegant Monochrome Mini Dress",
        price: "Rp 230.000 - 300.000",
        img: "images/dress8.png",
        desc: "Outfit putih premium dengan kesan minimalisDress midi dengan kombinasi warna hitam dan putih ini dibuat dari bahan crepe atau satin matte yang halus dan memberi kesan mewah. Model A-line dengan lengan panjang serta tali di bagian pinggang membantu menciptakan siluet tubuh yang ramping dan anggun. Desainnya yang simpel namun elegan membuat dress ini tampak profesional sekaligus feminin. Sangat cocok digunakan untuk acara formal, ke kantor, pesta kecil, atau acara keluarga, memberikan tampilan yang rapi, classy, dan timeless.",
        prices: {
      S: 230000,
      M: 250000,
      L: 270000,
      XL: 300000
    }
    },
    4: {
        name: "Floral Breeze Slit Dress",
        price: "Rp 230.000 - 300.000",
        img: "images/dress10.png",
        desc: "Dress panjang bermotif floral kecil ini dibuat dari bahan katun/rayon yang lembut, ringan, dan adem sehingga nyaman dipakai sepanjang hari. Didesain dengan square neckline dan lengan pendek yang memberi sentuhan feminin, dipadukan dengan belahan samping (slit) yang membuat tampilan terlihat lebih anggun sekaligus memberi ruang gerak yang nyaman. Modelnya sederhana namun manis, cocok untuk kamu yang ingin tampil effortless tanpa terlihat berlebihan. Dress ini sangat pas dikenakan untuk jalan santai, liburan, brunch, hingga hangout di siang hari, baik dipadukan dengan sneakers maupun sandal.",
        prices: {
      S: 230000,
      M: 250000,
      L: 270000,
      XL: 300000
    }
    },
    5: {
        name: "Elara Brown Plaid Dress",
        price: "Rp 150.000 - 180.000",
        img: "images/dress5.png",
        desc: " Dress wanita bermotif plaid (kotak) berbahan tweed ringan / polyester blend dengan potongan slim fit yang terlihat rapi dan profesional. Dipadukan dengan inner kemeja putih, dress ini hadir dalam warna coklat–krem dan cocok dipakai untuk kerja kantor, kuliah, meeting, maupun acara formal ringan.",
        prices: {
      S: 150000,
      M: 160000,
      L: 170000,
      XL: 180000
    }
    },
    6: {
        name: "Classic Plaid Mini Dress",
        price: "Rp 100.000",
        img: "images/dress4.png",
        desc: "Mini dress bermotif kotak ini terbuat dari bahan polyester blend yang jatuh rapi dan nyaman dipakai. Memiliki potongan sleeveless dengan siluet body-fit yang mampu menonjolkan bentuk tubuh secara proporsional tanpa terasa ketat. Motif plaid memberikan kesan klasik yang timeless, sementara panjang mini menambah sentuhan modern dan youthful. Dress ini cocok digunakan untuk nongkrong, jalan-jalan di kota, casual date, hingga acara santai bersama teman, dan mudah dipadukan dengan sneakers untuk tampilan kasual atau heels untuk look yang lebih rapi.",
        prices: {
      S: 100000,
      M: 100000,
      L: 100000,
      XL: 100000
    }
    },
    7: {
        name: "Celestia Black Slim Dress",
        price: "Rp 180.000 - 200.000",
        img: "images/dress3.png",
        desc: "Dress wanita berbahan polyester premium dengan model slim fit midi, dilengkapi lengan puff dan belahan samping (slit) yang memberi kesan feminin dan elegan. Hadir dalam warna hitam klasik, dress ini nyaman dipakai dan cocok untuk pesta, kondangan, dinner, acara formal, maupun acara malam.",
        prices: {
      S: 180000,
      M: 185000,
      L: 190000,
      XL: 200000
    }
    },
    8: {
        name: "Aurelia White Shirt Dress",
        price: "Rp 230.000 - 280.000",
        img: "images/dress1.png",
        desc: "Dress wanita berbahan katun premium yang adem dan nyaman dipakai seharian, dengan model kemeja lengan pendek dan potongan A-line midi yang memberikan kesan anggun. Dilengkapi belt pinggang untuk membentuk siluet tubuh lebih ramping. Hadir dalam warna putih, dress ini cocok digunakan untuk kuliah, kerja, meeting, acara formal ringan, hingga OOTD karena mudah dipadukan dengan berbagai aksesori.",
        prices: {
      S: 230000,
      M: 245000,
      L: 265000,
      XL: 280000
    }
    },
    9: {
        name: "Valencia White Long Dress",
        price: "Rp 230.000 - 260.000",
        img: "images/dress2.png",
        desc: "Dress panjang berbahan linen / katun premium yang ringan dan jatuh, dilengkapi belt pinggang serta belahan depan (slit) untuk tampilan lebih anggun dan feminin. Hadir dalam warna putih, dress ini cocok digunakan untuk kondangan, acara formal, dinner, liburan, maupun momen spesial.",
        prices: {
      S: 230000,
      M: 240000,
      L: 250000,
      XL: 260000
    }
    },
    10: {
        name: "Lunara Brown Vest Set",
        price: "Rp 250.000 - 270.000",
        img: "images/casual1.png",
        desc: "Setelan wanita berbahan polyester premium dengan model rompi tanpa lengan dan celana panjang wide leg yang memberi kesan modern dan elegan. Potongan rapi dengan warna coklat netral membuat tampilan terlihat profesional sekaligus stylish. Cocok digunakan untuk kerja, meeting, acara formal, dinner, hingga acara semi-formal.",
        prices: {
      S: 250000,
      M: 255000,
      L: 260000,
      XL: 270000
    }
    },
    11: {
        name: "Serena Grey Vest Set",
        price: "Rp 200.000 - 220.000",
        img: "images/casual2.png",
        desc: "Setelan wanita berbahan polyester premium yang nyaman dan jatuh, terdiri dari rompi kancing depan dan celana panjang lurus. Warna abu-abu memberikan kesan minimalis, rapi, dan profesional, sangat cocok dipakai untuk kerja kantor, meeting, acara formal, atau presentasi penting.",
        prices: {
      S: 200000,
      M: 205000,
      L: 210000,
      XL: 220000
    }
    },
    12: {
        name: "Aurelle Beige Vest Set",
        price: "Rp 200.000 - 220.000",
        img: "images/casual3.png",
        desc: "Setelan wanita berbahan polyester premium dengan potongan slim fit di bagian atas dan wide leg pants yang membuat siluet tubuh terlihat lebih jenjang. Warna beige memberikan kesan elegan, lembut, dan classy, cocok digunakan untuk kerja, meeting, acara formal ringan, maupun OOTD kantor.",
        prices: {
      S: 200000,
      M: 205000,
      L: 210000,
      XL: 220000
    }
    },
    13: {
        name: "Clarissa White Office Set",
        price: "Rp 230.000 - 250.000",
        img: "images/casual4.png",
        desc: "Setelan wanita berbahan katun premium untuk atasan dan polyester halus untuk bawahan, dengan model kemeja lengan panjang dan celana panjang lurus. Tampilan klasik berwarna putih dan cream memberikan kesan bersih, rapi, dan elegan, cocok dipakai untuk kerja kantor, meeting, acara formal, maupun daily office look.",
        prices: {
      S: 230000,
      M: 235000,
      L: 240000,
      XL: 250000
    }
    },
    14: {
        name: "Elviera Soft Pink Office Set",
        price: "Rp 230.000 - 250.000",
        img: "images/casual5.png",
        desc: "Setelan wanita berbahan polyester premium dengan model blouse lengan panjang dan celana panjang high waist yang nyaman dipakai seharian. Perpaduan warna soft pink dan putih menciptakan kesan feminin, elegan, dan profesional, cocok untuk kerja kantor, meeting, acara formal, hingga acara semi-formal.",
         prices: {
      S: 230000,
      M: 235000,
      L: 240000,
      XL: 250000
    }
    },
    15: {
        name: "Elena Office Set",
        price: "Rp 280.000 - 300.000",
        img: "images/casual6.png",
        desc: "Setelan wanita dengan atasan blouse putih berbahan poly cotton premium yang ringan dan nyaman dipakai seharian. Dipadukan dengan celana wide pants warna abu-abu berbahan semi wool yang jatuh rapi dan tidak menerawang. Model high waist memberi kesan kaki lebih jenjang dan siluet tubuh lebih proporsional.",
         prices: {
      S: 280000,
      M: 285000,
      L: 290000,
      XL: 300000
    }
    },
    16: {
        name: "Claire Chic Pants",
        price: "Rp 200.000 - 220.000",
        img: "images/casual7.png",
        desc: "Celana panjang wanita model wide pants dengan potongan high waist yang modern. Terbuat dari bahan crepe premium yang halus, flowy, dan nyaman dipakai. Warna putih memberi kesan bersih, classy, dan mudah dipadukan dengan berbagai atasan.",
         prices: {
      S: 200000,
      M: 205000,
      L: 210000,
      XL: 220000
    }
    },
    17: {
        name: "Paris Casual Pants",
        price: "Rp 200.000 - 220.000",
        img: "images/casual8.png",
        desc: "Celana panjang wanita berbahan linen cotton yang adem dan breathable. Model lurus dengan potongan santai, cocok untuk tampilan kasual yang tetap rapi. Ringan dipakai dan nyaman untuk aktivitas luar ruangan.",
        prices: {
      S: 200000,
      M: 205000,
      L: 210000,
      XL: 220000
    }
    },
    18: {
        name: "Monica Elegant Pants",
        price: "Rp 230.000 - 250.000",
        img: "images/casual9.png",
        desc: "Celana wide pants wanita dengan bahan poly crepe premium yang jatuh sempurna dan tidak mudah kusut. Potongan high waist menciptakan tampilan elegan dan profesional. Cocok untuk gaya formal maupun semi-formal.",
        prices: {
      S: 230000,
      M: 235000,
      L: 240000,
      XL: 250000
    }
    },
    19: {
        name: "Amara Lace Midi Dress",
        price: "Rp 400.000 - 470.000",
        img: "images/premium1.png",
        desc: "Dress wanita berbahan cotton broderie / embroidery lace yang ringan, adem, dan nyaman dipakai seharian. Mengusung model midi dress A-line dengan detail square neckline dan lengan pendek yang memberi kesan feminin dan anggun. Potongan pinggang pas membantu membentuk siluet tubuh, sementara desain rok bertingkat menciptakan tampilan flowy dan elegan saat melangkah. Hadir dalam warna putih, dress ini tidak menerawang dan cocok untuk tampilan fresh serta classy.",
        prices: {
      S: 400000,
      M: 425000,
      L: 445000,
      XL: 470000
    }
    },
    20: {
        name: "Autumn Lace Square Dress",
        price: "Rp 450.000 - 500.000",
        img: "images/premium2.png",
        desc: "Dress panjang bernuansa earthy ini dibuat dari bahan broderie/eyelet katun yang adem, ringan, dan nyaman dipakai. Didesain dengan square neckline, lengan pendek, serta potongan pinggang yang pas di badan dan rok mengembang, menciptakan siluet feminin dan anggun. Detail bordir berlubang memberi kesan natural sekaligus elegan. Cocok digunakan untuk acara semi-formal, brunch, garden party, hingga acara keluarga, baik dipadukan dengan heels maupun sandal.",
        prices: {
      S: 450000,
      M: 460000,
      L: 470000,
      XL: 500000
    }
    },
    21: {
        name: "Ivory Grace Flow Dress",
        price: "Rp 450.000 - 530.000",
        img: "images/premium3.png",
        desc: "Dress panjang warna ivory ini terbuat dari bahan chiffon emboss / organza motif yang ringan dan jatuh dengan indah. Model V-neck, lengan pendek dengan aksen ruffle, serta pinggang fitted memberikan tampilan anggun dan feminin. Rok bertingkat membuat dress terlihat flowy saat bergerak. Cocok untuk acara formal ringan, pesta outdoor, acara lamaran, hingga photoshoot, memberi kesan lembut dan classy.",
        prices: {
      S: 450000,
      M: 475000,
      L: 495000,
      XL: 530000
    }
    },
    22: {
        name: "Pearl Lace Cape Dress",
        price: "Rp 400.000 - 450.000",
        img: "images/premium4.png",
        desc: "Dress elegan berbahan lace premium dengan lapisan inner halus ini dipadukan dengan cape sifon transparan, menciptakan tampilan mewah dan eksklusif. Potongan panjang dengan detail renda memberi kesan anggun dan berkelas, sementara model cape menambah sentuhan modern. Dress ini sangat cocok dikenakan untuk acara formal, pesta malam, resepsi, atau acara resmi, memberikan aura feminin yang tenang dan sophisticated.",
        prices: {
      S: 400000,
      M: 415000,
      L: 430000,
      XL: 450000
    }
    },
    23: {
        name: "Sage Asymmetric Elegant Dress",
        price: "Rp 450.000 - 500.000",
        img: "images/premium5.png",
        desc: "Dress midi berwarna sage green ini dibuat dari bahan crepe premium yang halus, tidak menerawang, dan nyaman dipakai. Memiliki desain one-shoulder dengan potongan asimetris, memberikan kesan modern, chic, dan eksklusif. Siluetnya tegas namun tetap feminin, cocok untuk kamu yang ingin tampil standout tanpa berlebihan. Ideal untuk pesta formal, acara malam, gala dinner, atau event spesial.",
         prices: {
      S: 450000,
      M: 460000,
      L: 470000,
      XL: 500000
    }
    },
    24: {
        name: "Luxury Floral Organza Dress",
        price: "Rp 500.000 - 540.000",
        img: "images/premium6.png",
        desc: "Dress midi ini menggunakan bahan organza bordir premium dengan motif bunga yang detail dan mewah. Dilengkapi lengan puff dan pinggang yang pas, menciptakan siluet anggun dengan sentuhan klasik. Rok yang mengembang memberi kesan dramatis namun tetap feminin. Sangat cocok untuk acara pesta, wedding guest, acara resmi, atau event eksklusif, memberikan tampilan elegan dan berkelas.",
         prices: {
      S: 500000,
      M: 510000,
      L: 520000,
      XL: 540000
    }
    },
    25: {
        name: "Elora Mint Floral Dress",
        price: "Rp 400.000 - 470.000",
        img: "images/premium7.png",
        desc: "Dress wanita berbahan organza silk premium dengan motif floral lembut dan lengan puff yang memberi kesan feminin serta elegan. Potongan A-line midi membuat siluet terlihat anggun dan nyaman dipakai. Warna mint yang soft cocok digunakan untuk acara formal ringan, pesta siang, garden party, lamaran, hingga kondangan.",
         prices: {
      S: 400000,
      M: 420000,
      L: 440000,
      XL: 470000
    }
    },
    26: {
        name: "Evelyn Pastel Floral Dress",
        price: "Rp 400.000 - 450.000",
        img: "images/premium8.png",
        desc: "Dress wanita berbahan organza premium dengan motif floral pastel dan lengan puff panjang yang memberikan tampilan feminin dan anggun. Desain flare midi dress membuat dress terlihat flowy dan mewah saat dipakai. Cocok digunakan untuk kondangan, acara keluarga, bridal shower, pesta formal, maupun acara spesial lainnya.",
         prices: {
      S: 400000,
      M: 415000,
      L: 430000,
      XL: 500000
    }
    },
    27: {
        name: "Verona Green Maxi Dress",
        price: "Rp 450.000 - 550.000",
        img: "images/premium9.png",
        desc: "Dress wanita berbahan organza silk premium dengan motif abstrak floral bernuansa hijau yang memberikan kesan mewah dan eksklusif. Model maxi dress dengan lengan panjang dan detail kancing depan menciptakan tampilan anggun dan berkelas. Sangat cocok dikenakan untuk kondangan malam, pesta formal, acara resmi, atau event spesial.",
         prices: {
      S: 450000,
      M: 480000,
      L: 510000,
      XL: 550000
    }
    },
    
};

const params = new URLSearchParams(window.location.search);
const productId = params.get("id");
const product = products[productId];

if (product) {
  document.getElementById("productImage").src = product.img;
  document.getElementById("detail-name").textContent = product.name;
  document.getElementById("detail-desc").textContent = product.desc;

  document.getElementById("detail-price").textContent =
    "Rp " + product.prices.S.toLocaleString("id-ID");
}

let selectedSize = "";

const sizeButtons = document.querySelectorAll(".size-btn");

sizeButtons.forEach(btn => {
  btn.addEventListener("click", () => {
    sizeButtons.forEach(b => b.classList.remove("active"));
    btn.classList.add("active");

    selectedSize = btn.textContent;

    const newPrice = product.prices[selectedSize];
    document.getElementById("detail-price").textContent =
      "Rp " + newPrice.toLocaleString("id-ID");
  });
});

const addToCartBtn = document.querySelector(".btn-buy");

if (addToCartBtn) {
  addToCartBtn.addEventListener("click", () => {
    if (selectedSize === "") {
      alert("Silakan pilih ukuran terlebih dahulu");
      return;
    }

    let cart = JSON.parse(localStorage.getItem("cart")) || [];

    cart.push({
      id: productId,
      name: product.name,
      price: document.getElementById("detail-price").textContent,
      size: selectedSize,
      img: product.img
    });

    localStorage.setItem("cart", JSON.stringify(cart));

    alert("Produk berhasil ditambahkan ke keranjang");
  });
}


