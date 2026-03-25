import { Component, inject, OnInit } from '@angular/core';
import { QuestionService } from '../../../core/services/question.service';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';

@Component({
  standalone: true,
  selector: 'app-question-list',
  imports: [RouterModule, FormsModule],
  templateUrl: './question-list.component.html',
  styleUrls: ['./question-list.component.scss']
})
export class QuestionListComponent implements OnInit {

  private service = inject(QuestionService);

  questions: any[] = [];
  searchText = '';

  ngOnInit() {
    this.load();
  }

  load() {
    this.service.getAll().subscribe((res: any) => {
        console.log('ranjit: ',res);
      this.questions = res;
    });
  }

  search() {
    if (!this.searchText) {
      this.load();
      return;
    }

    this.service.search(this.searchText).subscribe((res: any) => {
      this.questions = res;
    });
  }
}