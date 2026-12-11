import { Component, ChangeDetectionStrategy } from '@angular/core';
import { TotsBaseColumnComponent } from '@tots/table';
@Component({
    selector: 'tots-status-task-column',
    templateUrl: './status-task-column.component.html',
    styleUrls: ['./status-task-column.component.css'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class StatusTaskColumnComponent extends TotsBaseColumnComponent {

}
