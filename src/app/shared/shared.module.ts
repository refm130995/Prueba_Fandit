import { NgModule } from '@angular/core';
import { CommonModule } from '@angular/common';

import { NewsModalComponent } from './components/news-modal/news-modal.component';
import { SafeNewsHtmlPipe } from './pipes/safe-news-html.pipe';

@NgModule({
  declarations: [SafeNewsHtmlPipe],
  imports: [CommonModule],
  exports: [SafeNewsHtmlPipe],
})
export class SharedModule {}
