import { Injectable } from '@angular/core';
import Swal from 'sweetalert2';

@Injectable({
    providedIn: 'root'
})
export class Notification {

    successnotication(title: string, message: string) {
        Swal.fire({
            title: title,
            text: message,
            icon: 'success',
            confirmButtonText: 'Aceptar'
        });
    }

    errornotication(title: string, message: string) {
        Swal.fire({
            title: title,
            text: message,
            icon: 'error',
            confirmButtonText: 'Aceptar'
        });
    }

    warningnotication(title: string, message: string) {
        Swal.fire({
            title: title,
            text: message,
            icon: 'warning',
            confirmButtonText: 'Aceptar'
        });
    }

    infonotication(title: string, message: string) {
        Swal.fire({
            title: title,
            text: message,
            icon: 'info',
            confirmButtonText: 'Aceptar'
        });
    }

    // Opciones personalizadas
    showCustomAlert(options: any) {
        Swal.fire({
            title: options.title,
            text: options.text,
            icon: options.icon,
            confirmButtonText: options.confirmText || 'Aceptar',
            cancelButtonText: options.cancelText || 'Cancelar',
            showCancelButton: options.showCancelButton || false,
            confirmButtonColor: options.confirmColor || '#3085d6',
            cancelButtonColor: options.cancelColor || '#d33',
            timer: options.timer,
            timerProgressBar: options.timerProgressBar || false
        }).then((result) => {
            if (options.callback) {
                options.callback(result.isConfirmed);
            }
        });
    }
}
