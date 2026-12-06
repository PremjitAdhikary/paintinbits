import { Injectable } from '@angular/core';
import { ImageLocationService } from 'src/app/shared/services/image-location.service';
import { IImage } from 'src/app/shared/domain/image';

@Injectable({
  providedIn: 'root'
})
export class MakingStoriesService {

  constructor(private _imgLocationService: ImageLocationService) { }

  getImagePath(imgPath: string) {
    return this._imgLocationService.getImagePath(imgPath);
  }

  getPublished(): IImage {
    return {
      hiPath: this.getImagePath('ms_publish_hi'),
      loPath: this.getImagePath('ms_publish_lo'),
      thumbPath: '',
      alt: 'Gogona 2025',
      text: '',
      description: ``
    };
  }

  getComic(): IImage[] {
    return [
      {
        hiPath: this.getImagePath('ms_cover_hi'),
        loPath: this.getImagePath('ms_cover_lo'),
        thumbPath: '',
        alt: '',
        text: '',
        description: ``
      }, 
      {
        hiPath: this.getImagePath('ms_00_hi'),
        loPath: this.getImagePath('ms_00_lo'),
        thumbPath: '',
        alt: '',
        text: '',
        description: ``
      }, 
      {
        hiPath: this.getImagePath('ms_01_hi'),
        loPath: this.getImagePath('ms_01_lo'),
        thumbPath: '',
        alt: '',
        text: '',
        description: ``
      },
      {
        hiPath: this.getImagePath('ms_02_hi'),
        loPath: this.getImagePath('ms_02_lo'),
        thumbPath: '',
        alt: '',
        text: '',
        description: ``
      },
      {
        hiPath: this.getImagePath('ms_03_hi'),
        loPath: this.getImagePath('ms_03_lo'),
        thumbPath: '',
        alt: '',
        text: '',
        description: ``
      },
      {
        hiPath: this.getImagePath('ms_04_hi'),
        loPath: this.getImagePath('ms_04_lo'),
        thumbPath: '',
        alt: '',
        text: '',
        description: ``
      },
      {
        hiPath: this.getImagePath('ms_05_hi'),
        loPath: this.getImagePath('ms_05_lo'),
        thumbPath: '',
        alt: '',
        text: '',
        description: ``
      },
      {
        hiPath: this.getImagePath('ms_06_hi'),
        loPath: this.getImagePath('ms_06_lo'),
        thumbPath: '',
        alt: '',
        text: '',
        description: ``
      },
      {
        hiPath: this.getImagePath('ms_07_hi'),
        loPath: this.getImagePath('ms_07_lo'),
        thumbPath: '',
        alt: '',
        text: '',
        description: ``
      },
      {
        hiPath: this.getImagePath('ms_end_hi'),
        loPath: this.getImagePath('ms_end_lo'),
        thumbPath: '',
        alt: '',
        text: '',
        description: ``
      }
    ];
  }

}
