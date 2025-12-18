import { Component, OnInit } from '@angular/core';
import { MatDialog } from '@angular/material/dialog';
import { NewsModalComponent } from './shared/components/news-modal/news-modal.component';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html',
})
export class AppComponent implements OnInit {
  currentYear = new Date().getFullYear();
  constructor(private dialog: MatDialog) { }

  ngOnInit(): void {
    this.openNewsModal();
  }

  openNewsModal(): void {
    this.dialog.open(NewsModalComponent, {
      panelClass: 'news-modal-panel',
      width: '90vw',
      maxWidth: '1100px',
      autoFocus: false,
      restoreFocus: false,
    });
  }
}
