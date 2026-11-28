import type { ComponentFixture } from '@angular/core/testing';
import { TestBed } from '@angular/core/testing';

import { TiposPage } from './tipos.page';

describe('TiposPage', () => {
  let component: TiposPage;
  let fixture: ComponentFixture<TiposPage>;

  beforeEach(async () => {
    fixture = TestBed.createComponent(TiposPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
