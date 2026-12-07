import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ArchitectureLab } from './architecture-lab';

describe('ArchitectureLab', () => {
  let component: ArchitectureLab;
  let fixture: ComponentFixture<ArchitectureLab>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ArchitectureLab],
    }).compileComponents();

    fixture = TestBed.createComponent(ArchitectureLab);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
