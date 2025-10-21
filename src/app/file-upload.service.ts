import { Injectable } from '@angular/core';
import { HttpClient, HttpEvent } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class FileUploadService {

  private apiUrl = 'http://localhost:8087/api/files';

  constructor(private http: HttpClient) { }

  uploadFile(file: File): Observable<HttpEvent<any>> {
    const formData: FormData = new FormData();
    formData.append('files', file); // ⚠️ 'files' au lieu de 'file'

    return this.http.post<HttpEvent<any>>(
      `${this.apiUrl}/upload-multiple`, // ⚠️ URL complète
      formData,
      {
        reportProgress: true,
        observe: 'events'
      }
    );
  }

  // Méthode pour upload multiple fichiers en une seule requête
  uploadMultipleFiles(files: File[]): Observable<HttpEvent<any>> {
    const formData: FormData = new FormData();

    // Ajouter chaque fichier avec le nom 'files'
    files.forEach(file => {
      formData.append('files', file);
    });

    return this.http.post<HttpEvent<any>>(
      `${this.apiUrl}/upload-multiple`,
      formData,
      {
        reportProgress: true,
        observe: 'events'
      }
    );
  }
}
