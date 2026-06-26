const projectData = {
    'bloom': {
        title: 'Skin In Bloom',
        category: 'Interactive Design, Personal Project, 2025',
        sector: 'Interactive Media',
        services: 'Installation, Creative Coding, Physical Computing',
        description: 'Skin in Bloom is an interactive installation inviting viewers to see growth as a process of acceptance. Through a skin-like material interface and digital growth modeling, touch and tension cause the skin to crack and flowers to emerge, revealing how pressure and time can transform into moments of becoming.',
        youtubeId: 'nTLK2DlRHvs?si=i0VYWXG8VEanZj-i',
        images: [
            'images/skin/1.jpg',
            'images/skin/2.jpg',
            'images/skin/3.jpg',
            'images/skin/4.jpg'
        ],
        previewImages: [
            'images/skin/preview1.png',
            'images/skin/preview3.png',
            'images/skin/preview2.png'
        ],
        previewCols: '1fr 1.2fr 1.3fr'
    },
    'taste': {
        title: 'Taste of Images',
        category: 'Interactive Design, Personal Project, 2024',
        sector: 'Interactive Media',
        services: 'Augmented Reality, Experience Design',
        description: 'Taste of Images is a project that explores the intersection of food and visual art. By using augmented reality, viewers can experience the flavors and textures of dishes through immersive visuals.',
        youtubeId: 'KKQPgYQiz00?si=b_IhUbtBxXgrZjzq',
        images: [
            'images/taste/1.jpg',
            'images/taste/2.jpg',
            'images/taste/3.jpg',
            'images/taste/4.jpg'
        ]
    },
    'wardrobe': {
        title: 'Wardrobe Butler',
        category: 'UI/UX, Personal Project, 2024',
        sector: 'Product Design',
        services: 'UI/UX, Design System, Prototyping',
        description: 'Wardrobe Butler is a digital wardrobe management system designed to help users better understand and utilize their existing clothing. The project addresses the problem of impulsive shopping and underused garments by transforming everyday outfit decisions into a structured, data-informed experience.',
        images: [
            'images/uiux/1.jpg',
            'images/uiux/2.jpg',
            'images/uiux/3.jpg',
            'images/uiux/4.jpg',
            'images/uiux/5.jpg',
            'images/uiux/6.jpg'
        ],
    },
    'recursive': {
        title: 'Recursive Realities',
        category: 'Interactive Design, Personal Project, 2025',
        sector: 'Interactive Media',
        services: 'Installation, Real-time Graphics, Gesture Interaction',
        description: 'Recursive Realities is an interactive installation exploring the relationship between information hoarding and the sense of control in the digital age. Through real-time image transformation and gesture-based interaction, viewers\' attempts to control and organize visual content instead lead to increasing distortion and chaos, revealing the tension between human behavior and information overload.',
        images: [
            'images/recursive/1.jpg',
            'images/recursive/2.jpg',
            'images/recursive/3.jpg',
            'images/recursive/4.jpg'
        ],
        youtubeId: 'zVw1qrqDSig?si=pwY1njcLmg1lc_9F'
    },
    'clock': {
        title: 'Invisible Minutes',
        category: 'Interactive Design, Personal Project, 2024',
        sector: 'Web Experience',
        services: 'Creative Coding, Web Design',
        description: 'Invisible Minutes is a website for perceiving time. This project maps the numbers 1 to 9 to different colors and makes the current minute consistent with the background color, making it visually disappear.',
        demo: 'http://67.205.186.8/project2/',
        image: 'images/Clock_pre.png',
    },
    'robbery': {
        title: 'Robbery Game',
        category: 'Game Design, Group Project, 2024',
        sector: 'Interactive Narrative',
        services: 'Unity, Depthkit, Performance, Video Editing',
        role: 'recording, performance, Depthkit integration, Unity scene construction, and video editing',
        description: 'Robbery Game is an interactive narrative project based on real urban spaces, exploring the interweaving relationship between insecurity, moral choices, and daily violence. This project takes the streets of New York as the setting, creating an immersive experience centered around the theme of "being robbed".',
        image: 'images/Robbery_pre.png',
        youtubeId: 'ObNAiEDSB_s?si=DYrhfttsPMz1fCrF'
    },
    'foodsubway': {
        title: 'Food Subway',
        category: 'Interactive Design, Personal Project, 2023',
        sector: 'Speculative Design',
        services: 'Concept Design, Motion, Storytelling',
        description: 'Food Subway is a speculative infrastructure project based on the subway system. This project breaks down food delivery into multiple local links and connects different stations through underground transportation tracks, enabling delivery personnel to complete handover and delivery only within a fixed area.',
        image: 'images/foodsubway.png',
        youtubeId: 'ZMERQCGG6H8?si=ShZuCrbT-iAy2Xgf'
    },
    'y2k': {
        title: 'Algorithmic Y2K',
        category: 'Interactive Design, Group Project, 2025',
        sector: 'Audio-Visual Performance',
        services: 'TouchDesigner, Algorithmic Composition, Live Visuals',
        role: 'using Nyquist (SAL) for algorithmic composition and music structure design, translating the sound spectrum and rhythm parameters into real-time flowing visual images in TouchDesigner',
        description: 'Algorithmic Y2K is an experimental music and video project that combines algorithmic composition with real-time visual generation. It re-examines the nostalgic aesthetics and technological imagination in digital culture from the early 2000s.',
        youtubeId: 'wZCGvetWyBQ?si=xC7XkdD9MAa0q-fX'
    },
    'toast': {
        title: "A Toast's Adventure",
        category: 'Film, Personal Project, 2025',
        sector: 'Animation',
        services: 'Stop Motion, Storytelling, Frame-by-Frame Animation',
        description: "A Toast's Adventure, explores the intersection of storytelling and everyday objects. Through a series of hand-crafted frames, the animation depicts the hidden emotional life of a piece of toast, transforming a routine breakfast item into a protagonist on a journey of self-discovery.",
        images: [
            'images/toast/1.png',
            'images/toast/2.png',
        ],
        youtubeId: '3YLyWhc1bpU?si=lXc4eT3yF15S1Orh'
    },
    'cuowei': {
        title: 'The Misaligned Light And Loss',
        category: 'Film, Group Project, 2023',
        sector: 'Narrative Film',
        services: 'Cinematography, Styling, Color Grading',
        role: 'cinematography, Styling & Makeup, Color Grading',
        description: 'The Misaligned Light and Loss is a poignant narrative short film that explores the intricate emotional landscape between a mother and daughter.',
        youtubeId: 'IYbwRqukkNU?si=Woa-RlaOyQq_m8e4'
    },
    'paper': {
        title: 'Under The Paper',
        category: 'Photography, Personal Project, 2024',
        sector: 'Photography',
        services: 'Portraiture, Mixed Media, Collage',
        description: 'Through portraiture and mixed-media collage, this series examines the pressure of high-stakes testing. By reassembling destroyed exam papers, it seeks to reconstruct the fragmented souls of students beyond their "standard answers".',
        images: [
            'images/paper/2.jpg',
            'images/paper/3.jpg',
            'images/paper/4.jpg',
            'images/paper/5.jpg',
            'images/paper/6.jpg',
            'images/paper/7.jpg',
        ],
    },
    'college': {
        title: 'The College Moment',
        category: 'Film, Group Project, 2022',
        sector: 'Documentary Film',
        services: 'Storyboarding, Cinematography',
        role: 'storyboarding, Cinematography',
        description: 'An exploration of the peaceful intervals within university life. A collaborative film dedicated to the beauty of the everyday and the poetry found in the mundane.',
        youtubeId: 'mmfoJG-frlo?si=HfMowG2AWuUvBPRBpleID'
    },
    'fitkit': {
        title: 'Fit Kit',
        category: 'Interactive Design, Group Project, 2023',
        sector: 'Interactive Media',
        services: 'ml5.js, p5.js, Motion Recognition',
        role: 'ml5 model training, p5.js interaction coding, website construction, and final testing',
        description: 'Fit Kit is an interactive training system based on body motion recognition, focusing on the uncertainty of action accuracy and self-judgment that individuals experience during independent fitness exercises.',
        youtubeId: '4ru9UH37Eto?si=jP917w2g3Uo-t_C8'
    },
};

const categoryMap = {
    'Interactive Media':       { label: 'Interactive', filter: 'Interactive', cls: 'interactive' },
    'Web Experience':          { label: 'Interactive', filter: 'Interactive', cls: 'interactive' },
    'Interactive Narrative':   { label: 'Interactive', filter: 'Interactive', cls: 'interactive' },
    'Speculative Design':      { label: 'Interactive', filter: 'Interactive', cls: 'interactive' },
    'Audio-Visual Performance':{ label: 'Interactive', filter: 'Interactive', cls: 'interactive' },
    'Product Design':          { label: 'UI/UX',       filter: 'UI/UX',       cls: 'uiux'        },
    'Animation':               { label: 'Film',        filter: 'Film',        cls: 'film'        },
    'Narrative Film':          { label: 'Film',        filter: 'Film',        cls: 'film'        },
    'Documentary Film':        { label: 'Film',        filter: 'Film',        cls: 'film'        },
    'Photography':             { label: 'Photography', filter: 'Photography', cls: 'photo'       },
};

const thumbFallbacks = { cuowei: 'images/cuowei.png', y2k: 'images/y2k.jpg' };

const projectOrder = ['bloom','taste','recursive','wardrobe','toast','clock','robbery','paper','foodsubway','y2k','cuowei','college','fitkit'];

function getProjectImages(id, data, max) {
    if (data.previewImages) return data.previewImages;
    const imgs = [];
    if (data.images && data.images.length > 0) {
        imgs.push(...data.images.slice(0, max));
    } else if (data.image) {
        imgs.push(data.image);
    } else if (thumbFallbacks[id]) {
        imgs.push(thumbFallbacks[id]);
    }
    if (imgs.length < max && data.youtubeId) {
        const vidId = data.youtubeId.split('?')[0];
        const ytThumb = `https://img.youtube.com/vi/${vidId}/hqdefault.jpg`;
        while (imgs.length < max) imgs.push(ytThumb);
    }
    return imgs.slice(0, max);
}

function getThumbSrc(id, data) {
    if (data.previewImages && data.previewImages.length > 0) return data.previewImages[0];
    if (data.images && data.images.length > 0) return data.images[0];
    if (data.image) return data.image;
    if (thumbFallbacks[id]) return thumbFallbacks[id];
    if (data.youtubeId) {
        const vidId = data.youtubeId.split('?')[0];
        return `https://img.youtube.com/vi/${vidId}/hqdefault.jpg`;
    }
    return null;
}

function updatePreview(id) {
    const panel = document.getElementById('preview-panel');
    if (!panel) return;
    const data = projectData[id];
    const src = getThumbSrc(id, data);
    if (src) {
        if (!panel.querySelector('img')) {
            panel.innerHTML = `<img src="${src}" alt="${data.title}">`;
        } else {
            const img = panel.querySelector('img');
            img.style.opacity = '0';
            setTimeout(() => {
                img.src = src;
                img.alt = data.title;
                img.style.opacity = '1';
            }, 180);
        }
    }
}

function renderWorkGrid() {
    const grid = document.getElementById('work-grid');
    if (!grid) return;
    grid.innerHTML = '';

    const cols = 3;

    projectOrder.forEach(id => {
        const data = projectData[id];
        const thumb = getThumbSrc(id, data);
        const cat = categoryMap[data.sector] || { filter: 'Interactive' };

        const cell = document.createElement('div');
        cell.className = 'gallery-item';
        cell.dataset.sector = cat.filter;
        if (thumb) cell.innerHTML = `<img src="${thumb}" alt="${data.title}" loading="lazy">`;
        cell.addEventListener('click', () => showProject(id));
        grid.appendChild(cell);
    });

    // Pad last row with empty cells
    const remainder = projectOrder.length % cols;
    if (remainder !== 0) {
        for (let i = 0; i < cols - remainder; i++) {
            grid.appendChild(document.createElement('div'));
        }
    }
}

document.addEventListener('DOMContentLoaded', () => {
    renderWorkGrid();

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            renderWorkGrid(btn.dataset.filter);
        });
    });
});

let lastScrollPosition = 0;

function showProject(projectId) {
    const recentView = document.getElementById('recent-work');
    const detailView = document.getElementById('project-detail');
    const detailBody = document.getElementById('detail-body');

    recentView.style.display = 'none';
    detailView.style.display = 'block';
    document.getElementById('about-page').style.display = 'none';
    document.getElementById('projects').style.display = '';
    window.scrollTo({ top: 0, behavior: 'instant' });

    const data = projectData[projectId];

    if (!data) return;

    // Collect all images
    const imgs = [];
    if (data.images && data.images.length > 0) imgs.push(...data.images);
    else if (data.image) imgs.push(data.image);
    if (imgs.length === 0 && thumbFallbacks[projectId]) imgs.push(thumbFallbacks[projectId]);

    function imgSection(src) {
        return `
            <div class="dimg-section">
                <div class="dimg-dots"><span>•</span><span>•</span></div>
                <div class="dimg-wrap"><img src="${src}" alt="${data.title}" loading="lazy"></div>
            </div>`;
    }

    let imagesHTML = imgs.map(imgSection).join('');

    if (data.youtubeId) {
        const vidId = data.youtubeId.split('?')[0];
        imagesHTML += `
            <div class="dimg-section">
                <div class="dimg-dots"><span>•</span><span>•</span></div>
                <div class="dimg-wrap dimg-video">
                    <iframe src="https://www.youtube.com/embed/${vidId}"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowfullscreen></iframe>
                </div>
            </div>`;
    }

    // Meta lines
    const meta = [];
    if (data.sector)   meta.push(`<p><b>[sector]</b> ${data.sector}</p>`);
    if (data.services) meta.push(`<p><b>[services]</b> ${data.services}</p>`);
    if (data.role)     meta.push(`<p><b>[role]</b> ${data.role}</p>`);
    if (data.demo)     meta.push(`<p><b>[demo]</b> <a href="${data.demo}" target="_blank">${data.demo}</a></p>`);

    // Prev / next
    const idx = projectOrder.indexOf(projectId);
    const prevId = projectOrder[idx - 1];
    const nextId = projectOrder[idx + 1];
    const prevBtn = prevId ? `<button class="dnav-btn" onclick="showProject('${prevId}')">←prev</button>` : `<span></span>`;
    const nextBtn = nextId ? `<button class="dnav-btn" onclick="showProject('${nextId}')">next→</button>` : `<span></span>`;

    detailBody.innerHTML = `
        <div class="detail-layout">
            <div class="detail-images">${imagesHTML}</div>
            <div class="detail-info">
                <div class="detail-info-body">
                    <h2 class="dtitle">${data.title}</h2>
                    <p class="ddesc"><b>[concept]</b> ${data.description}</p>
                    <div class="dmeta">${meta.join('')}</div>
                </div>
                <div class="detail-info-nav">${prevBtn}${nextBtn}</div>
            </div>
        </div>`;
}

function showRecent() {
    document.getElementById('recent-work').style.display = '';
    document.getElementById('project-detail').style.display = 'none';
    document.getElementById('about-page').style.display = 'none';
    document.getElementById('projects').style.display = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
}

function toggleFilters() {
    const content = document.getElementById('toggle-content');
    const btn = document.getElementById('toggle-btn');
    const isOpen = content.classList.toggle('visible');
    btn.textContent = (isOpen ? '— ' : '+ ') + 'Toggle ⊙';
}

function filterGallery(filter) {
    document.querySelectorAll('.tag-btn[data-filter]').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.filter === filter);
    });
    document.querySelectorAll('.gallery-item[data-sector]').forEach(item => {
        item.style.display = (filter === 'all' || item.dataset.sector === filter) ? '' : 'none';
    });
}

function setTheme(theme) {
    document.body.classList.toggle('light-theme', theme === 'light');
    document.getElementById('btn-night').classList.toggle('active', theme === 'night');
    document.getElementById('btn-light').classList.toggle('active', theme === 'light');
}

function showAbout() {
    document.getElementById('projects').style.display = 'none';
    document.getElementById('about-page').style.display = '';
    window.scrollTo({ top: 0, behavior: 'instant' });
}
