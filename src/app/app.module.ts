import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { BrowserAnimationsModule } from '@angular/platform-browser/animations';
import { HttpClientModule } from '@angular/common/http';

import { MatDialogModule } from '@angular/material/dialog';

import { AppComponent } from './app.component';
import { NewsModalComponent } from './shared/components/news-modal/news-modal.component';
import { SharedModule } from './shared/shared.module';

@NgModule({
  declarations: [AppComponent, NewsModalComponent],
  imports: [
    BrowserModule,
    BrowserAnimationsModule,
    HttpClientModule,
    MatDialogModule,
    SharedModule,
  ],
  bootstrap: [AppComponent],
})
export class AppModule {}
