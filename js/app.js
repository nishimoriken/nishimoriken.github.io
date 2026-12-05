'use strict';

(function () {
    const DATA = window.SITE_DATA;
    if (!DATA) return;

    const PAGE = document.body.dataset.page || 'home';

    /* ========================================================================
       Utility
       ======================================================================== */
    function escapeHtml(str) {
        return String(str || '')
            .replace(/&/g, '&amp;')
            .replace(/</g, '&lt;')
            .replace(/>/g, '&gt;')
            .replace(/"/g, '&quot;')
            .replace(/'/g, '&#39;');
    }

    function formatTime(sec) {
        if (!Number.isFinite(sec) || sec < 0) return '0:00';
        const m = Math.floor(sec / 60);
        const s = Math.floor(sec % 60);
        return m + ':' + String(s).padStart(2, '0');
    }

    function parseDateValue(dateStr) {
        if (!dateStr) return 0;
        const normalized = dateStr.replace(/\./g, '-');
        const ts = Date.parse(normalized);
        return Number.isNaN(ts) ? 0 : ts;
    }

    /* ========================================================================
       VHS Header & Tape Counter Footer
       ======================================================================== */
    function renderHeader() {
        const mount = document.getElementById('site-header-mount');
        if (!mount) return;

        const navItems = [
            { id: 'home', href: './index.html', en: 'ALL', ja: 'まとめ' },
            { id: 'music', href: './music.html', en: 'MUSIC', ja: '音楽' },
            { id: 'books', href: './books.html', en: 'BOOKS', ja: '本' },
            { id: 'movies', href: './movies.html', en: 'MOVIES', ja: '映画' },
            { id: 'diary', href: './diary.html', en: 'DIARY', ja: '日記' },
            { id: 'photos', href: './photos.html', en: 'PHOTOS', ja: '写真' }
        ];

        mount.innerHTML = `
            <header class="site-header">
                <div class="wrapper">
                    <div class="vhs-osd-bar">
                        <span class="osd-play"><span class="osd-rec-dot"></span> PLAY &#9654; SP</span>
                        <span>${escapeHtml(DATA.site.channel)}</span>
                        <span id="vhs-tape-counter">TAPE 00:00:00</span>
                    </div>

                    <div class="masthead-center">
                        <a href="./index.html" class="site-brand">
                            <span class="site-brand-title vhs-chromatic">${escapeHtml(DATA.site.title)}</span>
                            <span class="site-brand-sub">${escapeHtml(DATA.site.subtitle)}</span>
                        </a>
                    </div>

                    <div class="nav-band">
                        <button type="button" class="nav-toggle" id="nav-toggle" aria-expanded="false">[ MENU ]</button>
                        <nav class="site-nav" id="site-nav" aria-label="メインナビゲーション">
                            ${navItems.map(item => `
                                <a href="${item.href}" class="nav-link ${PAGE === item.id ? 'is-active' : ''}">
                                    <span>${item.en}</span>
                                    <span class="nav-ja">${item.ja}</span>
                                </a>
                            `).join('')}
                        </nav>
                    </div>
                </div>
            </header>
        `;

        // リアルタイムで進むVHSテープカウンター
        const counterEl = document.getElementById('vhs-tape-counter');
        if (counterEl) {
            let seconds = 0;
            setInterval(() => {
                seconds += 1;
                const hh = String(Math.floor(seconds / 3600)).padStart(2, '0');
                const mm = String(Math.floor((seconds % 3600) / 60)).padStart(2, '0');
                const ss = String(seconds % 60).padStart(2, '0');
                counterEl.textContent = `TAPE ${hh}:${mm}:${ss}`;
            }, 1000);
        }

        const toggle = document.getElementById('nav-toggle');
        const nav = document.getElementById('site-nav');
        if (toggle && nav) {
            toggle.addEventListener('click', () => {
                const open = nav.classList.toggle('is-open');
                toggle.setAttribute('aria-expanded', String(open));
            });
        }
    }

    function renderFooter() {
        const mount = document.getElementById('site-footer-mount');
        if (!mount) return;
        mount.innerHTML = `
            <footer class="site-footer">
                <div class="wrapper">
                    <p class="footer-end vhs-chromatic">--- END OF TAPE ---</p>
                    <p class="footer-copy">${escapeHtml(DATA.site.copyright)}</p>
                </div>
            </footer>
        `;
    }

    /* ========================================================================
       Modals & Lightbox
       ======================================================================== */
    let currentPhotoIndex = 0;

    function mountModals() {
        const mount = document.getElementById('modals-mount');
        if (!mount) return;

        mount.innerHTML = `
            <div class="modal-backdrop" id="detail-modal" aria-hidden="true" role="dialog" aria-modal="true">
                <div class="modal-panel">
                    <div class="modal-header">
                        <span id="detail-modal-bar">VIEWER.TXT</span>
                        <button type="button" class="modal-close" data-close-modal="detail-modal">CLOSE [X]</button>
                    </div>
                    <div class="modal-body" id="detail-modal-content"></div>
                </div>
            </div>

            <div class="modal-backdrop" id="lightbox-modal" aria-hidden="true" role="dialog" aria-modal="true">
                <div class="modal-panel lightbox-panel">
                    <div class="modal-header">
                        <span id="lightbox-bar">35MM STILL VIEWER</span>
                        <button type="button" class="modal-close" data-close-modal="lightbox-modal">CLOSE [X]</button>
                    </div>
                    <div class="modal-body" style="padding: 16px;">
                        <div class="lightbox-img-wrap">
                            <img id="lightbox-img" src="" alt="">
                        </div>
                        <div class="lightbox-footer">
                            <div>
                                <div id="lightbox-title" style="font-size: 0.98rem;"></div>
                                <div id="lightbox-meta" style="font-size: 0.78rem; color: var(--ink-muted); margin-top: 2px;"></div>
                            </div>
                            <div class="lightbox-nav">
                                <button type="button" class="pixel-btn" id="lightbox-prev">&larr; PREV</button>
                                <span id="lightbox-counter" style="font-family: var(--font-vhs); font-size: 1.15rem; color: var(--ink-muted);"></span>
                                <button type="button" class="pixel-btn" id="lightbox-next">NEXT &rarr;</button>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;

        document.querySelectorAll('.modal-backdrop').forEach(backdrop => {
            backdrop.addEventListener('click', (e) => {
                if (e.target === backdrop) closeModal(backdrop.id);
            });
        });
        document.querySelectorAll('[data-close-modal]').forEach(btn => {
            btn.addEventListener('click', () => closeModal(btn.dataset.closeModal));
        });

        const prevBtn = document.getElementById('lightbox-prev');
        const nextBtn = document.getElementById('lightbox-next');

        if (prevBtn) prevBtn.addEventListener('click', () => showLightboxPhoto(currentPhotoIndex - 1));
        if (nextBtn) nextBtn.addEventListener('click', () => showLightboxPhoto(currentPhotoIndex + 1));

        document.addEventListener('keydown', (e) => {
            const lb = document.getElementById('lightbox-modal');
            const dm = document.getElementById('detail-modal');
            if (lb && lb.classList.contains('is-open')) {
                if (e.key === 'Escape') closeModal('lightbox-modal');
                if (e.key === 'ArrowLeft') showLightboxPhoto(currentPhotoIndex - 1);
                if (e.key === 'ArrowRight') showLightboxPhoto(currentPhotoIndex + 1);
            } else if (dm && dm.classList.contains('is-open')) {
                if (e.key === 'Escape') closeModal('detail-modal');
            }
        });
    }

    function openModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.add('is-open');
        el.setAttribute('aria-hidden', 'false');
        document.body.style.overflow = 'hidden';
    }

    function closeModal(id) {
        const el = document.getElementById(id);
        if (!el) return;
        el.classList.remove('is-open');
        el.setAttribute('aria-hidden', 'true');
        document.body.style.overflow = '';
    }

    function openBookModal(bookId) {
        const book = DATA.books.find(b => b.id === bookId);
        if (!book) return;
        const bar = document.getElementById('detail-modal-bar');
        const container = document.getElementById('detail-modal-content');
        if (bar) bar.textContent = `BOOK_NOTE / ${book.date}`;
        container.innerHTML = `
            <div style="display:flex; align-items:center; gap:10px; margin-bottom:12px;">
                <span class="stamp-badge" data-cat="books">BOOKS</span>
                <span style="font-family:var(--font-vhs); font-size:1.15rem; color:var(--ink-muted);">${escapeHtml(book.date)}</span>
            </div>
            <h2 style="margin: 0 0 4px; font-size: 1.25rem; font-weight: 400;">${escapeHtml(book.title)}</h2>
            <p style="margin: 0 0 16px; font-size: 0.85rem; color: var(--ink-muted);">${escapeHtml(book.author)}</p>
            <blockquote class="book-quote" style="font-size: 0.9rem; margin-bottom: 18px;">${escapeHtml(book.quote)}</blockquote>
            <div class="diary-body">${escapeHtml(book.review)}</div>
            <div class="pixel-tags" style="margin-top: 20px; margin-bottom: 0;">
                ${(book.tags || []).map(t => `<span class="pixel-tag">#${escapeHtml(t)}</span>`).join('')}
            </div>
        `;
        openModal('detail-modal');
    }

    function openMovieModal(movieId) {
        const movie = (DATA.movies || []).find(m => m.id === movieId);
        if (!movie) return;
        const bar = document.getElementById('detail-modal-bar');
        const container = document.getElementById('detail-modal-content');
        if (bar) bar.textContent = `MOVIE_TICKET / ${movie.ticketNo || movie.date}`;
        container.innerHTML = `
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:12px;">
                <span class="stamp-badge" data-cat="movies">MOVIES</span>
                <span style="font-family:var(--font-vhs); font-size:1.15rem; color:var(--ink-muted);">${escapeHtml(movie.date)}</span>
                ${movie.year ? `<span style="font-family:var(--font-vhs); font-size:1.15rem; color:var(--ink-muted);">RELEASED: ${escapeHtml(movie.year)}</span>` : ''}
            </div>
            <h2 style="margin: 0 0 4px; font-size: 1.25rem; font-weight: 400;">${escapeHtml(movie.title)}</h2>
            <p style="margin: 0 0 16px; font-family:var(--font-vhs); font-size: 1.15rem; color: var(--ink-muted);">DIR. ${escapeHtml(movie.director)}</p>
            <blockquote class="movie-quote" style="font-size: 0.9rem; margin-bottom: 18px;">${escapeHtml(movie.quote)}</blockquote>
            <div class="diary-body">${escapeHtml(movie.review)}</div>
            <div class="pixel-tags" style="margin-top: 20px; margin-bottom: 0;">
                ${(movie.tags || []).map(t => `<span class="pixel-tag">#${escapeHtml(t)}</span>`).join('')}
            </div>
        `;
        openModal('detail-modal');
    }

    function openDiaryModal(diaryId) {
        const entry = DATA.diary.find(d => d.id === diaryId);
        if (!entry) return;
        const bar = document.getElementById('detail-modal-bar');
        const container = document.getElementById('detail-modal-content');
        if (bar) bar.textContent = `DIARY_LOG / ${entry.date}`;
        container.innerHTML = `
            <div style="display:flex; flex-wrap:wrap; align-items:center; gap:10px; margin-bottom:12px; font-family:var(--font-vhs); font-size:1.1rem; color:var(--ink-muted);">
                <span class="stamp-badge" data-cat="diary">DIARY</span>
                <span>${escapeHtml(entry.date)}</span>
                ${entry.weather ? `<span>WEATHER:${escapeHtml(entry.weather)}</span>` : ''}
                ${entry.mood ? `<span>MOOD:${escapeHtml(entry.mood)}</span>` : ''}
            </div>
            <h2 style="margin: 0 0 16px; font-size: 1.25rem; font-weight: 400;">${escapeHtml(entry.title)}</h2>
            <div class="diary-body">${escapeHtml(entry.body)}</div>
            <div class="pixel-tags" style="margin-top: 20px; margin-bottom: 0;">
                ${(entry.tags || []).map(t => `<span class="pixel-tag">#${escapeHtml(t)}</span>`).join('')}
            </div>
        `;
        openModal('detail-modal');
    }

    function showLightboxPhoto(index) {
        const photos = DATA.photos;
        if (!photos.length) return;
        currentPhotoIndex = (index + photos.length) % photos.length;
        const photo = photos[currentPhotoIndex];

        const bar = document.getElementById('lightbox-bar');
        const img = document.getElementById('lightbox-img');
        const title = document.getElementById('lightbox-title');
        const meta = document.getElementById('lightbox-meta');
        const counter = document.getElementById('lightbox-counter');

        if (bar) bar.textContent = `${photo.sceneNo || 'SCENE'} — ${photo.stamp || photo.date}`;
        if (img) {
            img.src = photo.src;
            img.alt = photo.title;
        }
        if (title) title.textContent = photo.title;
        if (meta) meta.textContent = [photo.date, photo.location, photo.caption].filter(Boolean).join(' / ');
        if (counter) counter.textContent = `${currentPhotoIndex + 1} / ${photos.length}`;

        openModal('lightbox-modal');
    }

    /* ========================================================================
       Audio Engine (実ファイル再生 + デモ用ローファイシンセ)
       ======================================================================== */
    const AudioPlayer = {
        activeTrackId: null,
        audioEl: null,
        ctx: null,
        demoTimer: null,
        demoProgressTimer: null,
        demoStartTime: 0,
        demoDuration: 24,

        presets: {
            rainy: [261.63, 329.63, 392.00, 493.88, 440.00, 392.00, 329.63, 293.66],
            night: [220.00, 261.63, 329.63, 392.00, 349.23, 329.63, 293.66, 246.94],
            morning: [293.66, 369.99, 440.00, 554.37, 493.88, 440.00, 369.99, 329.63]
        },

        stop() {
            if (this.audioEl) {
                this.audioEl.pause();
                this.audioEl = null;
            }
            if (this.demoTimer) {
                clearInterval(this.demoTimer);
                this.demoTimer = null;
            }
            if (this.demoProgressTimer) {
                clearInterval(this.demoProgressTimer);
                this.demoProgressTimer = null;
            }
            if (this.activeTrackId) {
                this.updateUI(this.activeTrackId, false, 0, null);
                this.activeTrackId = null;
            }
        },

        toggle(track) {
            if (this.activeTrackId === track.id) {
                this.stop();
                return;
            }
            this.stop();
            this.activeTrackId = track.id;

            if (track.src) {
                this.playRealAudio(track);
            } else {
                this.playDemoSynth(track);
            }
        },

        playRealAudio(track) {
            const audio = new Audio(track.src);
            this.audioEl = audio;
            this.updateUI(track.id, true, 0, track.duration);

            audio.addEventListener('timeupdate', () => {
                if (this.activeTrackId !== track.id) return;
                const ratio = audio.duration ? (audio.currentTime / audio.duration) * 100 : 0;
                const label = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
                this.updateUI(track.id, true, ratio, label);
            });

            audio.addEventListener('ended', () => this.stop());
            audio.play().catch(() => {
                this.audioEl = null;
                this.playDemoSynth(track);
            });
        },

        playDemoSynth(track) {
            const AudioContextClass = window.AudioContext || window.webkitAudioContext;
            if (!AudioContextClass) return;
            if (!this.ctx) this.ctx = new AudioContextClass();
            if (this.ctx.state === 'suspended') this.ctx.resume();

            const notes = this.presets[track.demoPreset] || this.presets.rainy;
            let step = 0;

            const triggerNote = () => {
                if (!this.ctx || this.activeTrackId !== track.id) return;
                const now = this.ctx.currentTime;
                const freq = notes[step % notes.length];
                step += 1;

                const osc = this.ctx.createOscillator();
                const oscSub = this.ctx.createOscillator();
                const gain = this.ctx.createGain();
                const filter = this.ctx.createBiquadFilter();

                osc.type = 'triangle';
                osc.frequency.setValueAtTime(freq, now);
                oscSub.type = 'sine';
                oscSub.frequency.setValueAtTime(freq * 0.5, now);

                filter.type = 'lowpass';
                filter.frequency.setValueAtTime(760, now);

                gain.gain.setValueAtTime(0.0001, now);
                gain.gain.exponentialRampToValueAtTime(0.09, now + 0.08);
                gain.gain.exponentialRampToValueAtTime(0.0001, now + 2.4);

                osc.connect(filter);
                oscSub.connect(filter);
                filter.connect(gain);
                gain.connect(this.ctx.destination);

                osc.start(now);
                oscSub.start(now);
                osc.stop(now + 2.5);
                oscSub.stop(now + 2.5);
            };

            this.demoStartTime = Date.now();
            this.updateUI(track.id, true, 0, `0:00 / 0:${this.demoDuration}`);
            triggerNote();
            this.demoTimer = setInterval(triggerNote, 1500);

            this.demoProgressTimer = setInterval(() => {
                if (this.activeTrackId !== track.id) return;
                const elapsed = (Date.now() - this.demoStartTime) / 1000;
                if (elapsed >= this.demoDuration) {
                    this.stop();
                    return;
                }
                const ratio = (elapsed / this.demoDuration) * 100;
                this.updateUI(track.id, true, ratio, `${formatTime(elapsed)} / 0:${this.demoDuration}`);
            }, 150);
        },

        seek(track, ratio) {
            if (this.activeTrackId === track.id && this.audioEl && this.audioEl.duration) {
                this.audioEl.currentTime = this.audioEl.duration * ratio;
            }
        },

        updateUI(trackId, playing, percent, timeText) {
            document.querySelectorAll(`[data-track-card="${trackId}"]`).forEach(card => {
                card.classList.toggle('is-playing', playing);
                const status = card.querySelector('.cassette-play-text');
                if (status) status.textContent = playing ? '■ STOP' : '▶ PLAY';
                const fill = card.querySelector('.progress-fill');
                if (fill) fill.style.width = `${Math.min(100, Math.max(0, percent))}%`;
                const label = card.querySelector('.time-label');
                if (label && timeText !== null) label.textContent = timeText;
                if (label && !playing) {
                    const track = DATA.music.find(t => t.id === trackId);
                    label.textContent = `0:00 / ${track ? track.duration : '0:24'}`;
                }
            });
        }
    };

    /* ========================================================================
       Component Templates
       ======================================================================== */
    function createTrackCard(track, index) {
        const el = document.createElement('article');
        el.className = 'track-card';
        el.dataset.trackCard = track.id;
        const sideLabel = track.trackNo || `SIDE A-0${index + 1}`;

        const credit = track.artist || track.instrument || '';
        el.innerHTML = `
            <button type="button" class="cassette-box" aria-label="再生・停止">
                <div class="cassette-label">
                    <span>${escapeHtml(sideLabel)}</span>
                    <span>90m</span>
                </div>
                <div class="cassette-window">
                    <span class="cassette-reel"></span>
                    <span class="cassette-reel"></span>
                </div>
                <span class="cassette-play-text">&#9654; PLAY</span>
            </button>
            <div class="track-body">
                <div class="track-top">
                    <h3 class="track-title">${escapeHtml(track.title)}</h3>
                    <span class="track-meta">${escapeHtml(credit)}${track.date ? ' / ' + escapeHtml(track.date) : ''}</span>
                </div>
                <p class="track-note">${escapeHtml(track.note)}</p>
                <div class="player-controls">
                    <div class="progress-track" title="シーク">
                        <div class="progress-fill"></div>
                    </div>
                    <span class="time-label">0:00 / ${escapeHtml(track.duration)}</span>
                    ${track.url ? `<a href="${escapeHtml(track.url)}" target="_blank" rel="noopener noreferrer" class="pixel-btn">LINK</a>` : ''}
                </div>
            </div>
        `;

        el.querySelector('.cassette-box').addEventListener('click', () => AudioPlayer.toggle(track));
        el.querySelector('.progress-track').addEventListener('click', (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            AudioPlayer.seek(track, (e.clientX - rect.left) / rect.width);
        });
        return el;
    }

    function createBookCard(book) {
        const el = document.createElement('article');
        el.className = 'book-card';
        el.tabIndex = 0;
        el.innerHTML = `
            <div class="book-cover" style="background-color: ${escapeHtml(book.coverColor || '#ebe5d8')};">
                <span class="book-cover-label">${escapeHtml(book.title)}</span>
            </div>
            <div class="book-info">
                <span class="book-date">${escapeHtml(book.date)}</span>
                <h3 class="book-title">${escapeHtml(book.title)}</h3>
                <p class="book-author">${escapeHtml(book.author)}</p>
                <p class="book-quote">${escapeHtml(book.quote)}</p>
                <div class="card-footer-row">
                    <span>${(book.tags || []).map(t => `#${escapeHtml(t)}`).join(' ')}</span>
                    <span class="pixel-btn">READ</span>
                </div>
            </div>
        `;
        const open = () => openBookModal(book.id);
        el.addEventListener('click', open);
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                open();
            }
        });
        return el;
    }

    function createMovieCard(movie, index) {
        const el = document.createElement('article');
        el.className = 'movie-card';
        el.tabIndex = 0;
        const ticketNo = movie.ticketNo || `NO. ${String(index + 1).padStart(3, '0')}`;
        el.innerHTML = `
            <div class="movie-ticket-stub" style="background-color: ${escapeHtml(movie.accentColor || '#ded9cb')};">
                <span>ADMIT ONE / ${escapeHtml(ticketNo)}</span>
                <span>${escapeHtml(movie.date)}</span>
            </div>
            <div class="movie-ticket-body">
                <h3 class="movie-title">${escapeHtml(movie.title)}</h3>
                <p class="movie-meta">DIR. ${escapeHtml(movie.director)}${movie.year ? ' (' + escapeHtml(movie.year) + ')' : ''}</p>
                <p class="movie-quote">${escapeHtml(movie.quote)}</p>
                <div class="card-footer-row">
                    <span>${(movie.tags || []).map(t => `#${escapeHtml(t)}`).join(' ')}</span>
                    <span class="pixel-btn">REVIEW</span>
                </div>
            </div>
        `;
        const open = () => openMovieModal(movie.id);
        el.addEventListener('click', open);
        el.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                open();
            }
        });
        return el;
    }

    function createDiaryCard(entry, clamp) {
        const el = document.createElement('article');
        el.className = 'diary-entry';
        el.innerHTML = `
            <div class="diary-bar">
                <span>LOG_${escapeHtml(entry.date)}</span>
                <span>${entry.weather ? 'WEATHER: ' + escapeHtml(entry.weather) : ''} ${entry.mood ? '/ MOOD: ' + escapeHtml(entry.mood) : ''}</span>
            </div>
            <div class="diary-content">
                <h3 class="diary-title">${escapeHtml(entry.title)}</h3>
                <div class="diary-body ${clamp ? 'is-clamped' : ''}">${escapeHtml(clamp ? entry.excerpt : entry.body)}</div>
                <div class="diary-actions">
                    <div class="pixel-tags" style="margin: 0;">
                        ${(entry.tags || []).map(t => `<span class="pixel-tag">#${escapeHtml(t)}</span>`).join('')}
                    </div>
                    ${clamp ? '<button type="button" class="pixel-btn">OPEN LOG &rarr;</button>' : ''}
                </div>
            </div>
        `;
        if (clamp) {
            const btn = el.querySelector('.pixel-btn');
            if (btn) btn.addEventListener('click', () => openDiaryModal(entry.id));
        }
        return el;
    }

    function createPhotoCard(photo, index) {
        const el = document.createElement('figure');
        el.className = 'photo-frame';
        el.style.margin = '0';
        const sceneNo = photo.sceneNo || `SCENE ${String(index + 1).padStart(2, '0')}`;

        el.innerHTML = `
            <div class="photo-film-strip">
                <span>${escapeHtml(sceneNo)}</span>
                <span>${escapeHtml(photo.location || '4:3 VHS')}</span>
            </div>
            <div class="photo-frame-img-wrap">
                <img class="lofi-img" src="${escapeHtml(photo.src)}" alt="${escapeHtml(photo.title)}" loading="lazy">
                <span class="photo-stamp-date">${escapeHtml(photo.stamp || photo.date)}</span>
            </div>
            <figcaption class="photo-caption-block">
                <h3 class="photo-title">${escapeHtml(photo.title)}</h3>
                <p class="photo-sub">${escapeHtml(photo.caption)}</p>
            </figcaption>
        `;

        el.addEventListener('click', () => showLightboxPhoto(index));
        return el;
    }

    /* ========================================================================
       Page Renderers
       ======================================================================== */
    function renderHomePage() {
        const heroMount = document.getElementById('hero-mount');
        if (heroMount) {
            const p = DATA.profile;
            heroMount.innerHTML = `
                <div class="vhs-monitor">
                    <div class="vhs-screen" id="hero-still">
                        <img class="lofi-img" id="hero-lofi-img" src="${escapeHtml(p.featuredPhoto.src)}" alt="${escapeHtml(p.featuredPhoto.subtitle)}">
                        <div class="vhs-overlay-top">
                            <span>PLAY &#9654;</span>
                            <span>SP</span>
                        </div>
                        <div class="vhs-overlay-bottom">
                            <span class="vhs-subtitle">${escapeHtml(p.featuredPhoto.subtitle)}</span>
                            <span class="vhs-timestamp">${escapeHtml(p.featuredPhoto.stamp)}</span>
                        </div>
                    </div>
                    <div class="vhs-monitor-foot">
                        <span>${escapeHtml(p.featuredPhoto.label)}</span>
                        <span>35MM STILL</span>
                    </div>
                </div>

                <div class="retro-window">
                    <div class="retro-window-bar">
                        <span>${escapeHtml(p.windowTitle)}</span>
                        <span class="window-dots"><span></span><span></span><span></span></span>
                    </div>
                    <div class="retro-window-body">
                        <h1 class="profile-name vhs-chromatic">${escapeHtml(p.nameEn)}</h1>
                        <p class="profile-name-ja">${escapeHtml(p.nameJa)}</p>
                        <p class="profile-heading">${escapeHtml(p.heading).replace(/\n/g, '<br>')}</p>
                        <p class="profile-bio">${escapeHtml(p.bio)}</p>
                        <div class="pixel-tags">
                            ${p.tags.map(t => `<span class="pixel-tag">${escapeHtml(t)}</span>`).join('')}
                        </div>
                        <div class="profile-links">
                            ${p.links.map(l => {
                                const external = l.href.startsWith('http');
                                return `<a href="${escapeHtml(l.href)}" ${external ? 'target="_blank" rel="noopener noreferrer"' : ''}>${escapeHtml(l.label)}</a>`;
                            }).join('')}
                        </div>
                    </div>
                </div>
            `;

            const still = document.getElementById('hero-still');
            if (still) still.addEventListener('click', () => showLightboxPhoto(0));
        }

        // Mixed Tape Index
        const allItems = [
            ...DATA.music.map(m => ({ type: 'music', date: m.date, title: m.artist ? `${m.title} — ${m.artist}` : m.title, text: m.note, raw: m })),
            ...DATA.books.map(b => ({ type: 'books', date: b.date, title: `${b.title} — ${b.author}`, text: b.summary, raw: b })),
            ...(DATA.movies || []).map(mv => ({ type: 'movies', date: mv.date, title: `${mv.title} (${mv.year})`, text: mv.summary, raw: mv })),
            ...DATA.diary.map(d => ({ type: 'diary', date: d.date, title: d.title, text: d.excerpt, raw: d })),
            ...DATA.photos.map((ph, idx) => ({ type: 'photos', date: ph.date, title: ph.title, text: ph.caption, src: ph.src, photoIndex: idx, raw: ph }))
        ].sort((a, b) => parseDateValue(b.date) - parseDateValue(a.date));

        const archiveGrid = document.getElementById('home-archive-grid');
        const filterBar = document.getElementById('home-filter-bar');

        function renderArchive(filter) {
            if (!archiveGrid) return;
            archiveGrid.innerHTML = '';
            const filtered = filter === 'all' ? allItems.slice(0, 8) : allItems.filter(i => i.type === filter);

            const labelMap = { music: 'MUSIC', books: 'BOOKS', movies: 'MOVIE', diary: 'DIARY', photos: 'PHOTO' };
            const linkMap = { music: './music.html', books: './books.html', movies: './movies.html', diary: './diary.html', photos: './photos.html' };

            filtered.forEach((item, idx) => {
                const row = document.createElement('article');
                row.className = 'program-row';
                row.innerHTML = `
                    <span class="program-no">${String(idx + 1).padStart(2, '0')}.</span>
                    <span class="program-date">${escapeHtml(item.date)}</span>
                    <span class="stamp-badge" data-cat="${item.type}">${labelMap[item.type]}</span>
                    <div class="program-main">
                        ${item.src ? `<img class="program-thumb" src="${escapeHtml(item.src)}" alt="${escapeHtml(item.title)}" loading="lazy">` : ''}
                        <div style="min-width: 0;">
                            <h3 class="program-title">${escapeHtml(item.title)}</h3>
                            <p class="program-sub">${escapeHtml(item.text)}</p>
                        </div>
                    </div>
                    <div class="program-actions">
                        <button type="button" class="pixel-btn js-open-item">
                            ${item.type === 'music' ? 'PLAY' : item.type === 'photos' ? 'VIEW' : 'OPEN'}
                        </button>
                        <a href="${linkMap[item.type]}" class="pixel-btn">PAGE</a>
                    </div>
                `;

                const thumb = row.querySelector('.program-thumb');
                const openBtn = row.querySelector('.js-open-item');
                const handleOpen = () => {
                    if (item.type === 'music') AudioPlayer.toggle(item.raw);
                    else if (item.type === 'books') openBookModal(item.raw.id);
                    else if (item.type === 'movies') openMovieModal(item.raw.id);
                    else if (item.type === 'diary') openDiaryModal(item.raw.id);
                    else if (item.type === 'photos') showLightboxPhoto(item.photoIndex);
                };

                if (openBtn) openBtn.addEventListener('click', handleOpen);
                if (thumb) thumb.addEventListener('click', handleOpen);
                archiveGrid.appendChild(row);
            });
        }

        renderArchive('all');

        if (filterBar) {
            filterBar.addEventListener('click', (e) => {
                const btn = e.target.closest('.filter-btn');
                if (!btn) return;
                filterBar.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('is-active'));
                btn.classList.add('is-active');
                renderArchive(btn.dataset.filter);
            });
        }

        const musicMount = document.getElementById('home-music-mount');
        if (musicMount) DATA.music.slice(0, 2).forEach((t, idx) => musicMount.appendChild(createTrackCard(t, idx)));

        const booksMount = document.getElementById('home-books-mount');
        if (booksMount) DATA.books.slice(0, 3).forEach(b => booksMount.appendChild(createBookCard(b)));

        const moviesMount = document.getElementById('home-movies-mount');
        if (moviesMount) (DATA.movies || []).slice(0, 3).forEach((mv, idx) => moviesMount.appendChild(createMovieCard(mv, idx)));

        const diaryMount = document.getElementById('home-diary-mount');
        if (diaryMount) DATA.diary.slice(0, 2).forEach(d => diaryMount.appendChild(createDiaryCard(d, true)));

        const photosMount = document.getElementById('home-photos-mount');
        if (photosMount) DATA.photos.slice(0, 3).forEach((ph, idx) => photosMount.appendChild(createPhotoCard(ph, idx)));
    }

    function renderMusicPage() {
        const mount = document.getElementById('music-page-mount');
        if (mount) DATA.music.forEach((t, idx) => mount.appendChild(createTrackCard(t, idx)));
    }

    function renderBooksPage() {
        const mount = document.getElementById('books-page-mount');
        if (mount) DATA.books.forEach(b => mount.appendChild(createBookCard(b)));
    }

    function renderMoviesPage() {
        const mount = document.getElementById('movies-page-mount');
        if (mount) (DATA.movies || []).forEach((mv, idx) => mount.appendChild(createMovieCard(mv, idx)));
    }

    function renderDiaryPage() {
        const mount = document.getElementById('diary-page-mount');
        if (mount) DATA.diary.forEach(d => mount.appendChild(createDiaryCard(d, false)));
    }

    function renderPhotosPage() {
        const mount = document.getElementById('photos-page-mount');
        if (mount) DATA.photos.forEach((ph, idx) => mount.appendChild(createPhotoCard(ph, idx)));
    }

    /* ========================================================================
       Init
       ======================================================================== */
    renderHeader();
    renderFooter();
    mountModals();

    if (PAGE === 'home') renderHomePage();
    else if (PAGE === 'music') renderMusicPage();
    else if (PAGE === 'books') renderBooksPage();
    else if (PAGE === 'movies') renderMoviesPage();
    else if (PAGE === 'diary') renderDiaryPage();
    else if (PAGE === 'photos') renderPhotosPage();
})();
