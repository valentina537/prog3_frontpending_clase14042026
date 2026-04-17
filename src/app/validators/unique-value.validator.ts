import { AbstractControl, AsyncValidatorFn, ValidationErrors } from '@angular/forms';
import { Observable, timer, of } from 'rxjs';
import { map, switchMap, catchError, first } from 'rxjs/operators';
import { AuthService } from '../services/auth.service';

export class CustomValidators {
    static uniqueValue(authService: AuthService, field: string): AsyncValidatorFn {
        return (control: AbstractControl): Observable<ValidationErrors | null> => {
            if (!control.value) return of(null);

            // CAMBIAMOS checkAvailability por checkUnique que es el que tenés en el servicio
            return timer(500).pipe( // Debounce [cite: 155, 187]
                switchMap(() => authService.checkUnique(field, control.value)), // Cancelación [cite: 154, 188]
                map(exists => (exists ? { [field + 'Taken']: true } : null)), // Error dinámico 
                catchError(() => of(null)), // Manejo silencioso [cite: 172]
                first()
            );
        };
    }
}