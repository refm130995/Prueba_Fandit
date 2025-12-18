import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { forkJoin, map, Observable } from 'rxjs';
import { NewsIntro, NewsPage } from '../../shared/models/news-pages.model';

@Injectable({ providedIn: 'root' })
export class NewsPagesService {
  constructor(private http: HttpClient) {}

  getIntro(): Observable<NewsIntro> {
    return this.http.get<NewsIntro>('assets/news-intro.json');
  }

  getPages(): Observable<NewsPage[]> {
    return this.http.get<NewsPage[]>('assets/news-pages.json').pipe(
      map((pages) => (Array.isArray(pages) ? pages : []))
    );
  }

  getAll(): Observable<{ intro: NewsIntro; pages: NewsPage[] }> {
    return forkJoin({
      intro: this.getIntro(),
      pages: this.getPages(),
    });
  }
}
