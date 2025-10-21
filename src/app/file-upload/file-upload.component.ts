import { Component } from '@angular/core';
import { FileUploadService } from '../file-upload.service';
import {HttpEvent, HttpEventType} from '@angular/common/http';

@Component({
  selector: 'app-file-upload',
  templateUrl: './file-upload.component.html',
  styleUrls: ['./file-upload.component.scss']
})
export class FileUploadComponent {

selectedFiles: File[] =[];
statuses:{[key: string]: string}= {};
uploadProgress: {[key: string]: number}={}; //le loader
errorMessage: string =''; //message d'erreur


constructor(private fileUploadService : FileUploadService){}

//choit d'un fichier par l'utilisateur :

onFileSelected( event: any): void {
  const files: FileList = event.target.files;
  this.errorMessage='';

  for (let i = 0; i < files.length; i++ ){
    const file = files[i];

    if(file.name.endsWith('.csv')){
      this.selectedFiles.push(file);
      this.statuses[file.name]='🕓En attente';
    }else{
     this.errorMessage = `❌ Le fichier "${file.name}" n’est pas un fichier CSV.`;
    }
  }
}

//suprimer un seul fichier
removeFile(index: number): void{
  const fileName = this.selectedFiles[index].name;
  this.selectedFiles.splice(index, 1);
  delete this.statuses[fileName];
  delete this.uploadProgress[fileName];
}

//supression de tous les fichiers
clearAll(): void{
  this.selectedFiles= [];
  this.statuses= {};
  this.uploadProgress = {};
}

//envoie des fichier au backend avec suivie de la progression
  uploadFiles(): void {
    // Si vous voulez upload un fichier à la fois
    this.selectedFiles.forEach(file => {
      this.statuses[file.name] = '🔄 Téléversement en cours...';

      this.fileUploadService.uploadFile(file).subscribe({
        next: (event: HttpEvent<any>) => {
          if (event.type === 4) { // HttpResponse
            this.statuses[file.name] = '✅ Téléversé';
          }
        },
        error: (err) => {
          console.error('Erreur upload:', err.error);
          this.errorMessage = '❌ Fichier existant';
          this.statuses[file.name] = '❌ Le fichier existe déjà ';
        }
      });
    });

    // OU upload tous les fichiers en une seule requête
    // this.uploadAllFilesAtOnce();
  }

// Méthode alternative pour upload en une seule requête
  uploadAllFilesAtOnce(): void {
    this.fileUploadService.uploadMultipleFiles(this.selectedFiles).subscribe({
      next: (event: HttpEvent<any>) => {
        if (event.type === 4) { // HttpResponse
          // Traiter la réponse
          this.selectedFiles.forEach(file => {
            this.statuses[file.name] = '✅ Téléversé';
          });
        }
      },
      error: (err) => {
        console.error('Erreur upload:', err);
        this.selectedFiles.forEach(file => {
          this.statuses[file.name] = '❌ Erreur lors du téléversement';
        });
      }
    });
  }

  agregation() {

  }
}
