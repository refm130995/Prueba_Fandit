import { Pipe, PipeTransform } from '@angular/core';
import { DomSanitizer, SafeHtml } from '@angular/platform-browser';

@Pipe({ name: 'safeNewsHtml' })
export class SafeNewsHtmlPipe implements PipeTransform {
    constructor(private sanitizer: DomSanitizer) { }

    transform(value: string | null | undefined): SafeHtml {
        const raw = (value ?? '').toString();

        const cleaned = raw
            .replace(/<(?!\/?(strong|br)\b)[^>]*>/gi, '')
            .replace(/\s+on\w+="[^"]*"/gi, '')
            .replace(/javascript:/gi, '');

        return this.sanitizer.bypassSecurityTrustHtml(cleaned);
    }
}
