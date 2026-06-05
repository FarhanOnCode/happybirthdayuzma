import os

html_template = """<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>{title}</title>
    <script src="https://cdn.tailwindcss.com"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/gsap/3.12.2/gsap.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/typed.js/2.0.12/typed.min.js"></script>
    <link href="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.css" rel="stylesheet">
    <script src="https://cdnjs.cloudflare.com/ajax/libs/aos/2.3.4/aos.js"></script>
    <script src="https://cdnjs.cloudflare.com/ajax/libs/particles.js/2.0.0/particles.min.js"></script>
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css">
    <link rel="stylesheet" href="global.css">
    <style>
        {custom_css}
    </style>
</head>
<body class="bg-black text-white overflow-hidden">
    <!-- Magic Cursor -->
    <div id="magic-cursor" class="magic-cursor"></div>
    <div id="magic-cursor-follower" class="magic-cursor-follower"></div>

    <div id="transition-overlay" class="fixed inset-0 bg-black z-[9999] pointer-events-none opacity-0"></div>
    
    <main id="content">
        {content}
    </main>

    <div class="fixed bottom-8 right-8 z-50">
        <a href="{next_page}" id="next-btn" class="hidden group flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-full border border-white/20 hover:bg-white/20 transition-all">
            <span class="text-pink-300 font-medium tracking-wider">{next_text}</span>
            <i class="fas fa-arrow-right text-pink-300 group-hover:translate-x-1 transition-transform"></i>
        </a>
    </div>

    <!-- Music Player Hidden -->
    <audio id="bg-music" loop>
        <source src="https://www.bensound.com/bensound-music/bensound-romantic.mp3" type="audio/mpeg">
    </audio>

    <script src="global.js"></script>
    <script>
        {custom_js}
    </script>
</body>
</html>
"""

pages = [
    ('index.html', 'Welcome To My Universe, Uzma', '<!-- Preloader & Page 1 Hero will be here -->', 'page2.html', 'Open Your Gift', '', ''),
    ('page2.html', 'A Gift For You', '<!-- Giant 3D Gift Box -->', 'page3.html', 'Why I Love You', '', ''),
    ('page3.html', '100 Reasons', '<!-- 100 Cards -->', 'page4.html', 'Our Memories', '', ''),
    ('page4.html', 'Memory Timeline', '<!-- Timeline -->', 'page5.html', 'Love Museum', '', ''),
    ('page5.html', 'Love Museum', '<!-- 3D Museum -->', 'page6.html', 'Movie Theater', '', ''),
    ('page6.html', 'Starring Us', '<!-- Cinema Room -->', 'page7.html', 'Our Songs', '', ''),
    ('page7.html', 'Song Dedication', '<!-- Vinyl Records -->', 'page8.html', 'Love Quiz', '', ''),
    ('page8.html', 'Interactive Quiz', '<!-- Quiz -->', 'page9.html', 'Love Story Game', '', ''),
    ('page9.html', 'Collect My Heart', '<!-- Mini Game -->', 'page10.html', 'Catch The Hearts', '', ''),
    ('page10.html', 'Catch The Hearts', '<!-- Arcade Game -->', 'page11.html', 'Spin The Wheel', '', ''),
    ('page11.html', 'Spin The Love Wheel', '<!-- Wheel of Fortune -->', 'page12.html', 'Compliments', '', ''),
    ('page12.html', 'Compliment Machine', '<!-- Endless Compliments -->', 'page13.html', 'Our Moodboard', '', ''),
    ('page13.html', 'Pinterest Wall', '<!-- Moodboard -->', 'page14.html', 'Secret Vault', '', ''),
    ('page14.html', 'Secret Vault', '<!-- Password Protected -->', 'page15.html', 'Your Certificate', '', ''),
    ('page15.html', 'Love Certificate', '<!-- Official Certificate -->', 'page16.html', 'Future Dreams', '', ''),
    ('page16.html', 'Future Dreams', '<!-- Dream Board -->', 'page17.html', 'Night Sky', '', ''),
    ('page17.html', 'Night Sky', '<!-- Star Map -->', 'page18.html', 'Love Calculator', '', ''),
    ('page18.html', 'Love Calculator', '<!-- Calculator -->', 'page19.html', 'The Final Surprise', '', ''),
    ('page19.html', 'Forever', '<!-- Finale -->', '#', 'Forever', '', ''),
]

for filename, title, content, next_page, next_text, custom_css, custom_js in pages:
    if not os.path.exists(filename):
        with open(filename, 'w', encoding='utf-8') as f:
            f.write(html_template.format(
                title=title, 
                content=content, 
                next_page=next_page, 
                next_text=next_text,
                custom_css=custom_css,
                custom_js=custom_js
            ))

print('Generated 19 pages.')
