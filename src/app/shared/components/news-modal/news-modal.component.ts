import {
  ChangeDetectionStrategy,
  ChangeDetectorRef,
  Component,
  OnInit,
} from '@angular/core';
import { MatDialogRef } from '@angular/material/dialog';
import { finalize } from 'rxjs/operators';
import { NewsPagesService } from '../../../core/services/news-pages.service';
import {
  NewsIntro,
  NewsPage,
  NewsSection,
} from '../../models/news-pages.model';

type ViewState = 'intro' | 'wizard';

@Component({
  selector: 'app-news-modal',
  templateUrl: './news-modal.component.html',
  styleUrls: ['./news-modal.component.scss'],
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NewsModalComponent implements OnInit {
  intro: NewsIntro | null = null;
  pages: NewsPage[] = [];
  selectedIndex = 0;

  view: ViewState = 'intro';
  loading = true;
  loadError = false;

  constructor(
    private dialogRef: MatDialogRef<NewsModalComponent>,
    private newsPagesService: NewsPagesService,
    private cdr: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    this.newsPagesService
      .getAll()
      .pipe(
        finalize(() => {
          this.loading = false;
          this.cdr.markForCheck();
        })
      )
      .subscribe({
        next: ({ intro, pages }) => {
          this.intro = intro ?? null;
          this.pages = Array.isArray(pages) ? pages : [];
          this.selectedIndex = 0;

          this.loadError = !this.intro && this.pages.length === 0;
          this.view = this.intro ? 'intro' : 'wizard';

          this.cdr.markForCheck();
        },
        error: (err) => {
          console.error('News modal load error:', err);
          this.intro = null;
          this.pages = [];
          this.loadError = true;
          this.cdr.markForCheck();
        },
      });
  }

  get page(): NewsPage {
    return this.pages[this.selectedIndex] ?? null;
  }

  get accentColor(): string {
    return this.page?.accentColor?.trim() || '#FFE500';
  }

  get isFirst(): boolean {
    return this.selectedIndex === 0;
  }

  get isLast(): boolean {
    return this.selectedIndex >= this.pages.length - 1;
  }

  get sectionsLayout(): 'grid' | 'split' {
    return this.page?.sectionsLayout === 'split' ? 'split' : 'grid';
  }

  get leftSection(): NewsSection | null {
    const p = this.page;
    if (!p || this.sectionsLayout !== 'split') return null;
    return p.sections.find((s) => s.slot === 'left') ?? p.sections[0] ?? null;
  }

  get rightSections(): NewsSection[] {
    const p = this.page;
    if (!p || this.sectionsLayout !== 'split') return [];
    const rights = p.sections.filter((s) => s.slot === 'right');
    return rights.length ? rights : p.sections.slice(1);
  }

  startWizard(): void {
    this.view = 'wizard';
    this.cdr.markForCheck();
  }

  select(i: number): void {
    if (i < 0 || i >= this.pages.length) return;
    this.selectedIndex = i;
    this.cdr.markForCheck();
  }

  prev(): void {
    if (this.view !== 'wizard') return;

    if (this.selectedIndex > 0) {
      this.selectedIndex -= 1;
    } else {
      this.view = 'intro';
    }

    this.cdr.markForCheck();
  }

  next(): void {
    if (!this.isLast) this.selectedIndex += 1;
    this.cdr.markForCheck();
  }

  close(): void {
    this.dialogRef.close();
  }
}
