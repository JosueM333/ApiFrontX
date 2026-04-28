import { Component, inject, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
  AbstractControl,
  ValidationErrors,
} from '@angular/forms';
import { Router, RouterLink } from '@angular/router';
import { AuthService } from '../../services/auth';

/** Validador personalizado: verifica que contraseña y confirmación coincidan */
function passwordsMatch(control: AbstractControl): ValidationErrors | null {
  const password = control.get('password')?.value;
  const confirmar = control.get('confirmarPassword')?.value;
  return password && confirmar && password !== confirmar
    ? { passwordsMismatch: true }
    : null;
}

@Component({
  selector: 'app-registro',
  standalone: true,
  imports: [ReactiveFormsModule, RouterLink],
  templateUrl: './registro.html',
  styleUrl: './registro.css',
})
export class Registro {
  private readonly fb = inject(FormBuilder);
  private readonly authService = inject(AuthService);
  private readonly router = inject(Router);

  readonly registroForm: FormGroup = this.fb.group(
    {
      nombre: ['', [Validators.required, Validators.minLength(2), Validators.maxLength(100)]],
      email: ['', [Validators.required, Validators.email]],
      password: ['', [Validators.required, Validators.minLength(6)]],
      confirmarPassword: ['', Validators.required],
    },
    { validators: passwordsMatch }
  );

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  onSubmit(): void {
    if (this.registroForm.invalid) {
      this.registroForm.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.error.set(null);

    const { nombre, email, password } = this.registroForm.value;

    this.authService.registro({ nombre, email, password }).subscribe({
      next: (res) => {
        this.loading.set(false);
        // Redirigimos al login con mensaje de confirmación como query param
        this.router.navigate(['/login'], {
          queryParams: { registrado: 'true', nombre: res.nombre },
        });
      },
      error: (err) => {
        this.loading.set(false);
        const msg =
          err.error?.message ||
          err.error?.errors?.Email?.[0] ||
          err.error?.errors?.Nombre?.[0] ||
          err.error?.errors?.Password?.[0] ||
          'Error al crear la cuenta. Inténtalo de nuevo.';
        this.error.set(msg);
      },
    });
  }

  get nombreControl() { return this.registroForm.get('nombre'); }
  get emailControl()  { return this.registroForm.get('email'); }
  get passwordControl() { return this.registroForm.get('password'); }
  get confirmarControl() { return this.registroForm.get('confirmarPassword'); }
}
