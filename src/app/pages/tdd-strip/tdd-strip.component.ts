import { Component, OnInit } from '@angular/core';
import { TddStripService } from '../services/tdd-strip.service';
import { IImage } from 'src/app/shared/domain/image';

@Component({
  selector: 'app-tdd-strip',
  templateUrl: './tdd-strip.component.html',
  styleUrls: ['./tdd-strip.component.css']
})
export class TddStripComponent implements OnInit {

  public comics!: IImage[];

  constructor(private _tddService:TddStripService) { }

  ngOnInit(): void {
    this.comics = this._tddService.getComic();
  }

}
