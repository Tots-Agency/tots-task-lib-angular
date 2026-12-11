import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TotsBaseColumnComponent } from '@tots/table';

@Component({
    selector: 'tots-assign-task-column',
    templateUrl: './assign-task-column.component.html',
    styleUrls: ['./assign-task-column.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class AssignTaskColumnComponent extends TotsBaseColumnComponent {

}
