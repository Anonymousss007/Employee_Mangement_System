import { Directive, ElementRef, HostListener, inject } from '@angular/core';

@Directive({
    selector: '[appHighlightRow]',
    standalone: true
})
export class HighlightRowDirective {
    private el = inject(ElementRef);

    @HostListener('mouseenter') onMouseEnter() {
        this.el.nativeElement.style.backgroundColor = '#f1f5f9';
    }

    @HostListener('mouseleave') onMouseLeave() {
        this.el.nativeElement.style.backgroundColor = '';
    }
}