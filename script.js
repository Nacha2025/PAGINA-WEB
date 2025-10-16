console.log('🚀 Iniciando Imagen Search v3.0...');

// 💬 FRASES MOTIVACIONALES
const motivationalQuotes = [
    "La belleza está en los ojos del que mira.",
    "Cada imagen cuenta una historia única.",
    "En la simplicidad encontramos la verdadera elegancia.",
    "La creatividad es la inteligencia divirtiéndose.",
    "Una imagen vale más que mil palabras.",
    "El arte de ver es encontrar algo extraordinario en lo ordinario.",
    "La fotografía es una manera de sentir, tocar y amar.",
    "Captura el momento, atesora el recuerdo.",
    "En cada imagen hay una nueva perspectiva del mundo.",
    "La luz da vida a las imágenes y color a los sueños.",
    "Observa el mundo con ojos de artista.",
    "Cada pixel cuenta una parte de la historia.",
    "La inspiración está en todas partes, solo hay que mirar.",
    "Las mejores imágenes nacen de las emociones más profundas.",
    "A través de las imágenes viajamos sin movernos.",
    "La naturaleza es el mejor maestro de composición.",
    "En la diversidad de imágenes encontramos la riqueza del mundo.",
    "Cada clic es una oportunidad de crear algo hermoso.",
    "Las imágenes conectan corazones a través de las distancias.",
    "En la paciencia del fotógrafo nace la imagen perfecta.",
    "Ver es un acto creativo que requiere esfuerzo.",
    "Las imágenes son ventanas a mundos inexplorados.",
    "En cada sombra y luz hay una historia esperando ser contada.",
    "La composición es el lenguaje silencioso de las imágenes.",
    "A través del arte visual expresamos lo inexpresable.",
    "Cada imagen es un momento congelado en la eternidad.",
    "La belleza visual nutre el alma y inspira el espíritu.",
    "En la contemplación de imágenes hermosas encontramos paz.",
    "Cada color en una imagen evoca una emoción diferente.",
    "Las mejores imágenes son aquellas que despiertan nuestros sentidos."
];

// 🖼️ IMÁGENES GENÉRICAS USANDO PICSUM (CONFIABLE)
const imageUrls = [
    'https://picsum.photos/800/600?random=1',
    'https://picsum.photos/800/600?random=2',
    'https://picsum.photos/800/600?random=3',
    'https://picsum.photos/800/600?random=4',
    'https://picsum.photos/800/600?random=5',
    'https://picsum.photos/800/600?random=6',
    'https://picsum.photos/800/600?random=7',
    'https://picsum.photos/800/600?random=8',
    'https://picsum.photos/800/600?random=9',
    'https://picsum.photos/800/600?random=10',
    'https://picsum.photos/800/600?random=11',
    'https://picsum.photos/800/600?random=12',
    'https://picsum.photos/800/600?random=13',
    'https://picsum.photos/800/600?random=14',
    'https://picsum.photos/800/600?random=15',
    'https://picsum.photos/800/600?random=16',
    'https://picsum.photos/800/600?random=17',
    'https://picsum.photos/800/600?random=18',
    'https://picsum.photos/800/600?random=19',
    'https://picsum.photos/800/600?random=20'
];

// 🎨 GRADIENTES COMO FALLBACK
const fallbackGradients = [
    'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #fa709a 0%, #fee140 100%)',
    'linear-gradient(135deg, #f093fb 0%, #f5576c 100%)',
    'linear-gradient(135deg, #4facfe 0%, #00f2fe 100%)',
    'linear-gradient(135deg, #43e97b 0%, #38f9d7 100%)',
    'linear-gradient(135deg, #f6d365 0%, #fda085 100%)',
    'linear-gradient(135deg, #96fbc4 0%, #f9f586 100%)',
    'linear-gradient(135deg, #fdbb2d 0%, #22c1c3 100%)'
];

// 📊 VARIABLES GLOBALES
let currentImageUrl = '';
let currentQuote = '';
let searchTerm = '';
let favorites = JSON.parse(localStorage.getItem('imageSearchFavorites')) || [];

// 🔍 ELEMENTOS DEL DOM
let searchInput, searchBtn, randomBtn, dailyBtn;
let imageContainer, loading, dailyQuote, currentDate;
let downloadBtn, shareBtn, favoriteBtn, newImageBtn;
let imageTitle, imageDescription, totalImages, totalQuotes;

// 🛠️ FUNCIONES UTILITARIAS
function getDailyIndex(arrayLength) {
    const today = new Date();
    const dayOfYear = Math.floor((today - new Date(today.getFullYear(), 0, 0)) / 1000 / 60 / 60 / 24);
    return dayOfYear % arrayLength;
}

function getRandomIndex(arrayLength) {
    return Math.floor(Math.random() * arrayLength);
}

function updateStats() {
    if (totalImages) totalImages.textContent = imageUrls.length;
    if (totalQuotes) totalQuotes.textContent = motivationalQuotes.length;
}

// 📅 FUNCIÓN PARA MOSTRAR FECHA
function displayCurrentDate() {
    console.log('📅 Mostrando fecha...');
    const today = new Date();
    const options = { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    };
    
    if (currentDate) {
        currentDate.textContent = today.toLocaleDateString('es-ES', options);
        console.log('✅ Fecha mostrada:', currentDate.textContent);
    }
}

// 💬 FUNCIÓN PARA MOSTRAR FRASES
function displayRandomQuote() {
    console.log('💬 Mostrando frase...');
    const quoteIndex = getRandomIndex(motivationalQuotes.length);
    currentQuote = motivationalQuotes[quoteIndex];
    
    if (dailyQuote) {
        dailyQuote.style.opacity = '0.7';
        setTimeout(() => {
            dailyQuote.textContent = `"${currentQuote}"`;
            dailyQuote.style.opacity = '1';
            console.log('✅ Frase mostrada:', currentQuote);
        }, 200);
    }
}

// 🎨 FUNCIÓN PARA CARGAR IMÁGENES
async function loadImage(imageUrl, isSearch = false) {
    return new Promise((resolve) => {
        console.log(`🖼️ Cargando imagen: ${imageUrl}`);
        
        const img = new Image();
        img.crossOrigin = 'anonymous';
        
        img.onload = function() {
            console.log('✅ Imagen cargada exitosamente');
            
            // Limpiar contenedor
            imageContainer.innerHTML = '';
            
            // Crear elemento de imagen
            const imageElement = document.createElement('img');
            imageElement.src = this.src;
            imageElement.alt = isSearch ? `Resultado de búsqueda: ${searchTerm}` : 'Imagen hermosa';
            
            // Añadir imagen al contenedor
            imageContainer.appendChild(imageElement);
            
            // Guardar URL actual
            currentImageUrl = this.src;
            
            // Actualizar información
            updateImageInfo(isSearch);
            
            resolve();
        };
        
        img.onerror = function() {
            console.log('⚠️ Error cargando imagen, usando gradiente');
            createGradientFallback();
            resolve();
        };
        
        // Timeout de 6 segundos
        setTimeout(() => {
            if (!img.complete) {
                console.log('⏰ Timeout de imagen, usando gradiente');
                img.onerror();
            }
        }, 6000);
        
        img.src = imageUrl;
    });
}

// 🎨 FUNCIÓN PARA GRADIENTE FALLBACK
function createGradientFallback() {
    console.log('🎨 Usando gradiente fallback...');
    
    if (!imageContainer) return;
    
    // Limpiar contenedor
    imageContainer.innerHTML = '';
    
    // Seleccionar gradiente aleatorio
    const gradientIndex = getRandomIndex(fallbackGradients.length);
    const selectedGradient = fallbackGradients[gradientIndex];
    
    // Crear elemento del paisaje con gradiente
    const gradientDiv = document.createElement('div');
    gradientDiv.style.cssText = `
        width: 100%;
        height: 100%;
        background: ${selectedGradient};
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 24px;
        font-weight: 600;
        text-shadow: 2px 2px 4px rgba(0,0,0,0.5);
        user-select: none;
    `;
    
    gradientDiv.textContent = '🎨 Arte Visual Generativo';
    
    imageContainer.appendChild(gradientDiv);
    
    console.log('✅ Gradiente fallback creado exitosamente');
}

// 📝 FUNCIÓN PARA ACTUALIZAR INFORMACIÓN DE IMAGEN
function updateImageInfo(isSearch = false) {
    if (imageTitle) {
        imageTitle.textContent = isSearch ? 
            `Resultado: "${searchTerm}"` : 
            'Imagen Inspiradora';
    }
    
    if (imageDescription) {
        imageDescription.textContent = isSearch ? 
            `Búsqueda realizada para: ${searchTerm}` : 
            'Descubre la belleza en cada pixel';
    }
}

// 🔍 FUNCIÓN DE BÚSQUEDA
async function performSearch(query) {
    if (!query.trim()) {
        console.log('⚠️ Búsqueda vacía');
        return;
    }
    
    searchTerm = query.trim();
    console.log(`🔍 Buscando: ${searchTerm}`);
    
    showLoading(true);
    
    // Para esta implementación, usaremos imágenes aleatorias
    // En un caso real, aquí harías una llamada a una API de búsqueda
    const randomImageIndex = getRandomIndex(imageUrls.length);
    const selectedImage = imageUrls[randomImageIndex];
    
    try {
        await loadImage(selectedImage, true);
        displayRandomQuote();
    } catch (error) {
        console.error('❌ Error en búsqueda:', error);
    } finally {
        showLoading(false);
    }
}

// 🎲 FUNCIÓN PARA IMAGEN ALEATORIA
async function loadRandomImage() {
    console.log('🎲 Cargando imagen aleatoria...');
    showLoading(true);
    
    const randomIndex = getRandomIndex(imageUrls.length);
    const selectedImage = imageUrls[randomIndex];
    
    searchTerm = ''; // Limpiar término de búsqueda
    
    try {
        await loadImage(selectedImage, false);
        displayRandomQuote();
    } catch (error) {
        console.error('❌ Error cargando imagen aleatoria:', error);
    } finally {
        showLoading(false);
    }
}

// 📅 FUNCIÓN PARA IMAGEN DEL DÍA
async function loadDailyImage() {
    console.log('📅 Cargando imagen del día...');
    showLoading(true);
    
    const dailyIndex = getDailyIndex(imageUrls.length);
    const selectedImage = imageUrls[dailyIndex];
    
    searchTerm = ''; // Limpiar término de búsqueda
    
    try {
        await loadImage(selectedImage, false);
        displayRandomQuote();
    } catch (error) {
        console.error('❌ Error cargando imagen del día:', error);
    } finally {
        showLoading(false);
    }
}

// ⏳ FUNCIÓN PARA MOSTRAR/OCULTAR LOADING
function showLoading(show) {
    if (loading) {
        loading.style.display = show ? 'flex' : 'none';
    }
}

// ⬇️ FUNCIÓN PARA DESCARGAR IMAGEN
async function downloadImage() {
    if (!currentImageUrl) {
        console.log('⚠️ No hay imagen para descargar');
        return;
    }
    
    console.log('⬇️ Descargando imagen...');
    
    try {
        // Mostrar loading en el botón
        const originalText = downloadBtn.textContent;
        downloadBtn.textContent = '⏳ Descargando...';
        downloadBtn.disabled = true;
        
        // Crear elemento de enlace para descarga
        const link = document.createElement('a');
        link.href = currentImageUrl;
        link.download = `imagen_${Date.now()}.jpg`;
        link.target = '_blank';
        
        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        
        console.log('✅ Descarga iniciada');
        
        // Feedback visual
        downloadBtn.textContent = '✅ ¡Descargado!';
        setTimeout(() => {
            downloadBtn.textContent = originalText;
            downloadBtn.disabled = false;
        }, 2000);
        
    } catch (error) {
        console.error('❌ Error descargando imagen:', error);
        downloadBtn.textContent = '❌ Error';
        setTimeout(() => {
            downloadBtn.textContent = '⬇️ Descargar';
            downloadBtn.disabled = false;
        }, 2000);
    }
}

// 📤 FUNCIÓN PARA COMPARTIR
async function shareImage() {
    console.log('📤 Compartiendo imagen...');
    
    const shareData = {
        title: 'Imagen Hermosa - Imagen Search',
        text: currentQuote ? `"${currentQuote}"` : 'Descubre imágenes hermosas',
        url: window.location.href
    };
    
    try {
        if (navigator.share) {
            await navigator.share(shareData);
            console.log('✅ Compartido exitosamente');
        } else {
            // Fallback: copiar URL al clipboard
            await navigator.clipboard.writeText(window.location.href);
            
            // Feedback visual
            const originalText = shareBtn.textContent;
            shareBtn.textContent = '✅ URL Copiada!';
            setTimeout(() => {
                shareBtn.textContent = originalText;
            }, 2000);
            
            console.log('✅ URL copiada al clipboard');
        }
    } catch (error) {
        console.error('❌ Error compartiendo:', error);
    }
}

// ❤️ FUNCIÓN PARA FAVORITOS
function toggleFavorite() {
    if (!currentImageUrl || !currentQuote) {
        console.log('⚠️ No hay contenido para guardar como favorito');
        return;
    }
    
    const favorite = {
        id: Date.now(),
        imageUrl: currentImageUrl,
        quote: currentQuote,
        searchTerm: searchTerm,
        timestamp: new Date().toISOString()
    };
    
    // Verificar si ya existe
    const existingIndex = favorites.findIndex(fav => fav.imageUrl === currentImageUrl);
    
    if (existingIndex >= 0) {
        // Remover de favoritos
        favorites.splice(existingIndex, 1);
        favoriteBtn.textContent = '🤍 Me Gusta';
        console.log('💔 Removido de favoritos');
    } else {
        // Agregar a favoritos
        favorites.push(favorite);
        favoriteBtn.textContent = '❤️ ¡Me Gusta!';
        console.log('💖 Agregado a favoritos');
    }
    
    // Guardar en localStorage
    localStorage.setItem('imageSearchFavorites', JSON.stringify(favorites));
    
    // Feedback visual
    const originalText = favoriteBtn.textContent;
    setTimeout(() => {
        favoriteBtn.textContent = existingIndex >= 0 ? '🤍 Me Gusta' : '❤️ Me Gusta';
    }, 2000);
}

// 🚀 FUNCIÓN DE INICIALIZACIÓN
function initializeApp() {
    console.log('🎯 INICIANDO IMAGEN SEARCH V3.0...');
    
    // Buscar elementos del DOM
    searchInput = document.getElementById('searchInput');
    searchBtn = document.getElementById('searchBtn');
    randomBtn = document.getElementById('randomBtn');
    dailyBtn = document.getElementById('dailyBtn');
    imageContainer = document.getElementById('imageContainer');
    loading = document.getElementById('loading');
    dailyQuote = document.getElementById('dailyQuote');
    currentDate = document.getElementById('currentDate');
    downloadBtn = document.getElementById('downloadBtn');
    shareBtn = document.getElementById('shareBtn');
    favoriteBtn = document.getElementById('favoriteBtn');
    newImageBtn = document.getElementById('newImageBtn');
    imageTitle = document.getElementById('imageTitle');
    imageDescription = document.getElementById('imageDescription');
    totalImages = document.getElementById('totalImages');
    totalQuotes = document.getElementById('totalQuotes');
    
    // Verificar elementos críticos
    const criticalElements = [searchInput, searchBtn, imageContainer, loading, dailyQuote];
    const missingElements = criticalElements.filter(el => !el);
    
    if (missingElements.length > 0) {
        console.error('❌ ELEMENTOS CRÍTICOS NO ENCONTRADOS');
        return;
    }
    
    try {
        // Configurar transiciones
        if (dailyQuote) {
            dailyQuote.style.transition = 'opacity 0.3s ease';
        }
        
        // Cargar contenido inicial
        displayCurrentDate();
        updateStats();
        loadDailyImage(); // Cargar imagen del día por defecto
        
        // Event listeners
        
        // Búsqueda
        if (searchBtn) {
            searchBtn.addEventListener('click', () => {
                const query = searchInput.value;
                performSearch(query);
            });
        }
        
        if (searchInput) {
            searchInput.addEventListener('keypress', (e) => {
                if (e.key === 'Enter') {
                    const query = searchInput.value;
                    performSearch(query);
                }
            });
        }
        
        // Sugerencias de búsqueda
        document.querySelectorAll('.suggestion-tag').forEach(tag => {
            tag.addEventListener('click', () => {
                const searchQuery = tag.getAttribute('data-search');
                searchInput.value = searchQuery;
                performSearch(searchQuery);
            });
        });
        
        // Botones del header
        if (randomBtn) {
            randomBtn.addEventListener('click', loadRandomImage);
        }
        
        if (dailyBtn) {
            dailyBtn.addEventListener('click', loadDailyImage);
        }
        
        // Acciones de imagen
        if (downloadBtn) {
            downloadBtn.addEventListener('click', downloadImage);
        }
        
        if (shareBtn) {
            shareBtn.addEventListener('click', shareImage);
        }
        
        if (favoriteBtn) {
            favoriteBtn.addEventListener('click', toggleFavorite);
        }
        
        if (newImageBtn) {
            newImageBtn.addEventListener('click', loadRandomImage);
        }
        
        console.log('🎉 ¡IMAGEN SEARCH V3.0 INICIALIZADA EXITOSAMENTE!');
        
    } catch (error) {
        console.error('💥 ERROR DURANTE LA INICIALIZACIÓN:', error);
    }
}

// 🔥 INICIALIZACIÓN MÚLTIPLE
console.log('📋 Estado del documento:', document.readyState);

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initializeApp);
} else {
    initializeApp();
}

window.addEventListener('load', function() {
    if (!dailyQuote || !dailyQuote.textContent.includes('"')) {
        console.log('🛠️ Ejecutando inicialización de respaldo...');
        initializeApp();
    }
});

console.log('✅ Imagen Search script cargado exitosamente');