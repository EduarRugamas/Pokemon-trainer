import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ProfilePokemonComponent } from './profile-pokemon.component';

describe('ProfilePokemonComponent', () => {
  let component: ProfilePokemonComponent;
  let fixture: ComponentFixture<ProfilePokemonComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ProfilePokemonComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(ProfilePokemonComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
