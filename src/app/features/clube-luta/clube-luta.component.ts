import { DatePipe, Location } from '@angular/common';
import { Component, HostListener, OnInit, inject, signal } from '@angular/core';
import { DomSanitizer, SafeResourceUrl } from '@angular/platform-browser';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';

import { ClubeLutaService } from '../../core/services/clube-luta.service';
import { ModalComponent } from '../../shared/components/custom-modal/custom-modal';
import { CLUBE_LUTA_VIDEOS, ClubeLutaVideo } from './clube-luta.data';
import { FORUM_CONFIG } from './forum.config';
import { fraseDoDia, hojeLocal } from './frases-dia.data';

@Component({
  selector: 'app-clube-luta',
  imports: [RouterLink, DatePipe, ModalComponent],
  templateUrl: './clube-luta.component.html',
  styleUrl: './clube-luta.component.scss',
})
export class ClubeLutaComponent implements OnInit {
  private readonly service = inject(ClubeLutaService);
  private readonly router = inject(Router);
  private readonly sanitizer = inject(DomSanitizer);
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);

  readonly videos = CLUBE_LUTA_VIDEOS;
  readonly forumEnabled = !!(FORUM_CONFIG.repoId && FORUM_CONFIG.categoryId);

  private static readonly WATCHED_KEY = 'clube-luta-watched';

  readonly watched = signal<ReadonlySet<string>>(ClubeLutaComponent.loadWatched());

  private static readonly QUOTE_KEY = 'clube-luta-frase-dia';

  readonly frase = fraseDoDia();
  showFrase = false;

  selected: ClubeLutaVideo | null = null;

  constructor() {
    const wanted = this.route.snapshot.queryParamMap.get('v');
    this.select(this.videos.find((v) => v.id === wanted) ?? this.videos[0], false);
  }

  watchedCount(): number {
    return this.videos.filter((v) => this.watched().has(v.id)).length;
  }

  initials(name: string): string {
    return name.split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join('');
  }
  tab: 'forum' | 'professor' = 'forum';
  drawerOpen = false;

  toggleDrawer() {
    this.drawerOpen = !this.drawerOpen;
  }

  @HostListener('document:keydown.escape')
  closeDrawer() {
    this.drawerOpen = false;
  }

  embedUrl: SafeResourceUrl | null = null;

  /** Na primeira visita de cada dia, mostra a frase do dia. */
  ngOnInit() {
    try {
      const hoje = hojeLocal();
      if (localStorage.getItem(ClubeLutaComponent.QUOTE_KEY) !== hoje) {
        this.showFrase = true;
        localStorage.setItem(ClubeLutaComponent.QUOTE_KEY, hoje);
      }
    } catch {
      /* storage indisponível: não mostra */
    }
  }

  closeFrase() {
    this.showFrase = false;
  }

  isWatched(video: ClubeLutaVideo): boolean {
    return this.watched().has(video.id);
  }

  toggleWatched(video: ClubeLutaVideo, checked: boolean) {
    const next = new Set(this.watched());
    if (checked) {
      next.add(video.id);
    } else {
      next.delete(video.id);
    }
    this.watched.set(next);
    try {
      localStorage.setItem(ClubeLutaComponent.WATCHED_KEY, JSON.stringify([...next]));
    } catch {
      /* storage indisponível: mantém só em memória */
    }
  }

  get isFile(): boolean {
    return !!this.selected && /\.(mp4|webm)$/i.test(this.selected.url);
  }

  private static loadWatched(): ReadonlySet<string> {
    try {
      const raw = typeof localStorage === 'undefined' ? null : localStorage.getItem(ClubeLutaComponent.WATCHED_KEY);
      const list: unknown = raw ? JSON.parse(raw) : [];
      return new Set(Array.isArray(list) ? list.filter((x): x is string => typeof x === 'string') : []);
    } catch {
      return new Set();
    }
  }

  select(video: ClubeLutaVideo | undefined, updateUrl = true) {
    if (!video) {
      return;
    }
    this.selected = video;
    this.drawerOpen = false;
    this.tab = 'forum';
    this.embedUrl = this.toEmbed(video.url);
    if (updateUrl) {
      this.location.replaceState(this.router.url.split('?')[0], `v=${video.id}`);
    }
    if (this.forumEnabled && typeof document !== 'undefined') {
      setTimeout(() => this.loadForum(video));
    }
  }

  logout() {
    this.service.lock();
    this.router.navigate(['/home']);
  }

  /** Converte links do YouTube (watch, youtu.be, embed) em URL de embed; null se não for YouTube. */
  private toEmbed(url: string): SafeResourceUrl | null {
    const match = url.match(/(?:youtu\.be\/|youtube\.com\/(?:watch\?v=|embed\/|live\/))([\w-]{11})/);
    if (!match) {
      return null;
    }
    return this.sanitizer.bypassSecurityTrustResourceUrl(
      `https://www.youtube-nocookie.com/embed/${match[1]}`,
    );
  }

  private loadForum(video: ClubeLutaVideo) {
    const host = document.getElementById('clube-forum');
    if (!host) {
      return;
    }
    host.innerHTML = '';
    const script = document.createElement('script');
    script.src = 'https://giscus.app/client.js';
    script.async = true;
    script.crossOrigin = 'anonymous';
    const attrs: Record<string, string> = {
      'data-repo': FORUM_CONFIG.repo,
      'data-repo-id': FORUM_CONFIG.repoId,
      'data-category': FORUM_CONFIG.category,
      'data-category-id': FORUM_CONFIG.categoryId,
      'data-mapping': 'specific',
      'data-term': `clube-luta: ${video.id}`,
      'data-strict': '1',
      'data-reactions-enabled': '1',
      'data-emit-metadata': '0',
      'data-input-position': 'top',
      'data-theme': FORUM_CONFIG.themeUrl,
      'data-lang': 'pt',
    };
    Object.entries(attrs).forEach(([k, v]) => script.setAttribute(k, v));
    host.appendChild(script);
  }
}
