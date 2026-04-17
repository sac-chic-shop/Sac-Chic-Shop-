// Chargement et injection des produits depuis data.js
document.addEventListener("DOMContentLoaded", () => {
    if (typeof siteData === "undefined") {
        console.error("data.js non chargé ou siteData manquant");
        return;
    }

    // 1. Appliquer l'image de fond sur la section hero
    const heroSection = document.querySelector(".hero");
    if (heroSection && siteData.background) {
        heroSection.style.backgroundImage = `url('${siteData.background}')`;
        heroSection.style.backgroundSize = "cover";
        heroSection.style.backgroundPosition = "center";
    }

    // 2. Fonction utilitaire pour créer une carte produit avec galerie d'images
    function createProductCard(produit) {
        const card = document.createElement("div");
        card.className = "product-card";

        // Galerie d'images
        const galleryDiv = document.createElement("div");
        galleryDiv.className = "image-gallery";
        
        if (produit.images && produit.images.length > 0) {
            produit.images.forEach(imgSrc => {
                const img = document.createElement("img");
                img.src = imgSrc;
                img.alt = produit.nom;
                img.loading = "lazy";
                galleryDiv.appendChild(img);
            });
        } else {
            const fallback = document.createElement("p");
            fallback.textContent = "Image non disponible";
            fallback.style.padding = "20px";
            galleryDiv.appendChild(fallback);
        }

        const infoDiv = document.createElement("div");
        infoDiv.className = "product-info";
        infoDiv.innerHTML = `
            <h4>${produit.nom}</h4>
            <div class="price">${produit.prix} DHS</div>
            <a href="https://wa.me/212772467775?text=Bonjour%2C%20je%20souhaite%20commander%20${encodeURIComponent(produit.nom)}%20au%20prix%20de%20${produit.prix}%20DHS" 
               class="whatsapp-order" target="_blank">
                <i class="fab fa-whatsapp"></i> Commander via WhatsApp
            </a>
        `;
        
        card.appendChild(galleryDiv);
        card.appendChild(infoDiv);
        return card;
    }

    // 3. Injection des sacs Hermès
    const hermesGrid = document.getElementById("sacs-hermes-grid");
    if (hermesGrid && siteData.produits.sacs.hermes) {
        siteData.produits.sacs.hermes.forEach(prod => {
            hermesGrid.appendChild(createProductCard(prod));
        });
    }

    // Sacs Fendi
    const fendiGrid = document.getElementById("sacs-fendi-grid");
    if (fendiGrid && siteData.produits.sacs.fendi) {
        siteData.produits.sacs.fendi.forEach(prod => {
            fendiGrid.appendChild(createProductCard(prod));
        });
    }

    // Bijoux Cartier
    const bijouxGrid = document.getElementById("bijoux-grid");
    if (bijouxGrid && siteData.produits.bijoux.cartier) {
        siteData.produits.bijoux.cartier.forEach(prod => {
            bijouxGrid.appendChild(createProductCard(prod));
        });
    }

    // Montres Rolex
    const rolexGrid = document.getElementById("montres-rolex-grid");
    if (rolexGrid && siteData.produits.montres.rolex) {
        siteData.produits.montres.rolex.forEach(prod => {
            rolexGrid.appendChild(createProductCard(prod));
        });
    }

    // Montres Rolex Boss
    const rolexBossGrid = document.getElementById("montres-rolexboss-grid");
    if (rolexBossGrid && siteData.produits.montres.rolexboss) {
        siteData.produits.montres.rolexboss.forEach(prod => {
            rolexBossGrid.appendChild(createProductCard(prod));
        });
    }

    // Montres Casio
    const casioGrid = document.getElementById("montres-casio-grid");
    if (casioGrid && siteData.produits.montres.casio) {
        siteData.produits.montres.casio.forEach(prod => {
            casioGrid.appendChild(createProductCard(prod));
        });
    }

    // 4. Menu mobile toggle
    const menuToggle = document.querySelector(".menu-toggle");
    const navMenu = document.querySelector(".nav-menu");
    if (menuToggle && navMenu) {
        menuToggle.addEventListener("click", () => {
            navMenu.classList.toggle("active");
        });
        // Fermer le menu lors du clic sur un lien
        document.querySelectorAll(".nav-link").forEach(link => {
            link.addEventListener("click", () => {
                navMenu.classList.remove("active");
            });
        });
    }

    // 5. Navigation active lors du scroll
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll(".nav-link");
    window.addEventListener("scroll", () => {
        let current = "";
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            if (scrollY >= sectionTop) {
                current = section.getAttribute("id");
            }
        });
        navLinks.forEach(link => {
            link.classList.remove("active");
            if (link.getAttribute("href") === `#${current}`) {
                link.classList.add("active");
            }
        });
    });
});