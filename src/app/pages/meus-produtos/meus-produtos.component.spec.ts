import { ComponentFixture, TestBed } from '@angular/core/testing';
import { MeusProdutosComponent } from './meus-produtos.component';
import { provideRouter } from '@angular/router';

describe('MeusProdutosComponent', () => {
  let component: MeusProdutosComponent;
  let fixture: ComponentFixture<MeusProdutosComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [MeusProdutosComponent],
      providers: [
        provideRouter([])
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(MeusProdutosComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('deve criar o componente', () => {
    expect(component).toBeTruthy();
  });
});