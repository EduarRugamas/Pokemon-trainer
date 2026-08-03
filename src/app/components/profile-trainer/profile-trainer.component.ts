import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule, FormControl, FormGroup, FormBuilder, Validators } from '@angular/forms';

import { suggestion, SUGGESTIONS } from '../../wrapper/interfaces/item.sugeretions';

import { FloatLabelModule } from 'primeng/floatlabel';
import { InputTextModule } from 'primeng/inputtext';
import { AutoCompleteModule } from 'primeng/autocomplete';
import { DatePickerModule } from 'primeng/datepicker';
import { ToggleSwitchModule } from 'primeng/toggleswitch';
import { InputMaskModule } from 'primeng/inputmask';
import { ButtonModule } from 'primeng/button';
import { Router } from '@angular/router';
import { LocalstorageService } from '../../wrapper/services/localstorage.service';
import { TrainerProfile } from '../../wrapper/interfaces/profile-trainer.interface';

@Component({
  selector: 'app-profile-trainer',
  imports: [
    ReactiveFormsModule, 
    CommonModule, 
    InputMaskModule, 
    FloatLabelModule, 
    InputTextModule, 
    AutoCompleteModule, 
    DatePickerModule, 
    ToggleSwitchModule, 
    ButtonModule
  ],
  templateUrl: './profile-trainer.component.html',
  styleUrl: './profile-trainer.component.css'
})
export class ProfileTrainerComponent {

  private readonly formBuilder: FormBuilder = inject(FormBuilder);
  private readonly routing: Router = inject(Router);
  private readonly localService: LocalstorageService = inject(LocalstorageService);

  readonly suggetions: suggestion[] = SUGGESTIONS;
  pasatiemposFiltrados: suggestion[] = [];
  fotoPerfil: string | null = null;
  nombreFoto: string | null = null;

  formRegister = this.formBuilder.group({
      nombre: ['', [Validators.required]],
      pasatiempoFavorito: this.formBuilder.control<suggestion | null>(null, Validators.required),
      fechaNacimiento: ['', [Validators.required]],
      esMayorEdad: this.formBuilder.nonNullable.control(false),
      numeroDui: this.formBuilder.control(''),
      numeroCarnet: this.formBuilder.control('')
  });

  constructor() {
    this.formRegister.controls.esMayorEdad.valueChanges.subscribe(esMayorEdad => 
      this.actualizarDocumento(esMayorEdad)
    );

    this.actualizarDocumento(this.formRegister.controls.esMayorEdad.value);
  }


  buscarPasatiempos(event: { query: string }): void {
   
    const texto = event.query.trim().toLowerCase();

    const seleccionado = this.formRegister.controls.pasatiempoFavorito.value;

      this.pasatiemposFiltrados = this.suggetions.filter( pasatiempo =>
        pasatiempo.name.toLowerCase().includes(texto) &&
        pasatiempo !== seleccionado
      );
  }

  get esMayorEdad(): boolean {
    return this.formRegister.controls.esMayorEdad.value;
  }

  get controlDocumentoActivo(): FormControl<string | null> {
    return this.esMayorEdad
      ? this.formRegister.controls.numeroDui
      : this.formRegister.controls.numeroCarnet;
  }

  public seleccionarImagen(event: Event): void {

  const input = event.target as HTMLInputElement;

  if (!input.files?.length) {
    return;
  }

  const file = input.files[0];

  if (!file.type.startsWith('image/')) {
    return;
  }

  if (file.size > 2 * 1024 * 1024) {
    console.warn('La imagen supera los 2 MB.');
    return;
  }

  this.nombreFoto = file.name;

  const reader = new FileReader();

  reader.onload = () => {
    this.fotoPerfil = reader.result as string;
  };

  reader.readAsDataURL(file);

}

  public guardarPerfilTrainer(): void {
    if (this.formRegister.invalid) {
      this.formRegister.markAllAsTouched();
      return;
    }


    const parseoFecha = this.formatearFecha(new Date(this.formRegister.controls.fechaNacimiento.value!));

    const perfilTrainer: TrainerProfile = {
      nombre: this.formRegister.controls.nombre.value,
      pasatiempo: this.formRegister.controls.pasatiempoFavorito.value,
      fechaCumple: parseoFecha,
      esMayorEdad: this.formRegister.controls.esMayorEdad.value,
      numeroCarnet:  this.formRegister.controls.numeroCarnet.value,
      fotoPerfil: this.fotoPerfil,
      numeroDui: this.formRegister.controls.numeroDui.value,
    };

    this.localService.guardar<TrainerProfile>('ProfileTrainer', perfilTrainer);

    this.routing.navigate(['register/pokemon']);

    console.log("Perfil Trainer: ", perfilTrainer);
  
  }

  public eliminarFoto(): void {

  this.fotoPerfil = null;
  this.nombreFoto = null;

  const input = document.getElementById('profileImage') as HTMLInputElement;

  if (input) {
    input.value = '';
  }

}

  private actualizarDocumento(esMayorEdad: boolean): void {
      const duiControl = this.formRegister.controls.numeroDui;
      const carnetControl = this.formRegister.controls.numeroCarnet;

      if (esMayorEdad) {
        carnetControl.reset();
        carnetControl.clearValidators();

        duiControl.setValidators([
          Validators.required,
          Validators.pattern(/^\d{8}-\d$/)
        ]);
      } else {
        duiControl.reset();
        duiControl.clearValidators();
      }

      duiControl.updateValueAndValidity();
      carnetControl.updateValueAndValidity();
  }


  private formatearFecha(fecha: Date): string {
    const year = fecha.getFullYear();
    const month = String(fecha.getMonth() + 1).padStart(2, '0');
    const day = String(fecha.getDate()).padStart(2, '0');

    return `${day}-${month}-${year}`;
  }

}
