import { Component, OnInit, inject, signal } from '@angular/core';
import {
  FormBuilder,
  FormGroup,
  Validators,
  ReactiveFormsModule,
} from '@angular/forms';
import { AtraccionService } from '../../services/atraccion';
import { Categoria } from '../../models/atraccion.model';

@Component({
  selector: 'app-admin-atracciones',
  imports: [ReactiveFormsModule],
  templateUrl: './admin-atracciones.html',
  styleUrl: './admin-atracciones.css',
})
export class AdminAtracciones implements OnInit {
  private readonly fb = inject(FormBuilder);
  private readonly atraccionService = inject(AtraccionService);

  readonly categorias = signal<Categoria[]>([]);
  readonly loading = signal(false);
  readonly mensaje = signal<{
    tipo: 'success' | 'error';
    texto: string;
  } | null>(null);

  readonly form: FormGroup = this.fb.group({
    nombre: ['', [Validators.required, Validators.minLength(3)]],
    descripcion: ['', [Validators.required, Validators.minLength(10)]],
    precioBase: [null, [Validators.required, Validators.min(1)]],
    ciudad: ['', [Validators.required]],
    categoriaId: [null, [Validators.required]],
    activo: [true],
  });

  /** Mock categorias fallback */
  private readonly mockCategorias: Categoria[] = [
    { id: 1, nombre: 'Cultural' },
    { id: 2, nombre: 'Playa & Resort' },
    { id: 3, nombre: 'Aventura & Naturaleza' },
    { id: 4, nombre: 'Gastronomía' },
    { id: 5, nombre: 'Urbano' },
  ];

  ngOnInit(): void {
    this.atraccionService.getCategorias().subscribe({
      next: (data) => this.categorias.set(data),
      error: () => this.categorias.set(this.mockCategorias),
    });
  }

  onSubmit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }

    this.loading.set(true);
    this.mensaje.set(null);

    const formValue = this.form.value;

    this.atraccionService
      .create({
        ...formValue,
        precioBase: Number(formValue.precioBase),
        categoriaId: Number(formValue.categoriaId),
      })
      .subscribe({
        next: () => {
          this.mensaje.set({
            tipo: 'success',
            texto: '¡Atracción creada exitosamente!',
          });
          this.form.reset();
          this.loading.set(false);
        },
        error: () => {
          this.mensaje.set({
            tipo: 'error',
            texto: 'Error al crear la atracción. Inténtalo de nuevo.',
          });
          this.loading.set(false);
        },
      });
  }

  getControl(name: string) {
    return this.form.get(name);
  }
}
