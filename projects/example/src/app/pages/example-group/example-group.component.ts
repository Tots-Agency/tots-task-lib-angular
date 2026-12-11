import { Component, OnInit, ChangeDetectionStrategy } from '@angular/core';
import { TotsListResponse } from '@tots/core';
import { TotsActionTable } from '@tots/table';
import { TotsDetailTaskModalConfig, TotsTaskService } from 'projects/tots/task/src/public-api';

@Component({
    selector: 'app-example-group',
    templateUrl: './example-group.component.html',
    styleUrls: ['./example-group.component.scss'],
    changeDetection: ChangeDetectionStrategy.Eager,
    standalone: false
})
export class ExampleGroupComponent implements OnInit {
  
    tasks = new TotsListResponse<any>();

    constructor(
      protected taskService: TotsTaskService
    ) { }
  
    ngOnInit(): void {
      this.loadMockData();
    }

    onTableAction(action: TotsActionTable) {
      if(action.key == 'click-row'){
        let config = new TotsDetailTaskModalConfig();
        config.disableAssign = true;
        config.task = action.item;
        config.extraActions = [
            {title: 'Action 1', color: 'red', key: 'accept'},
        ];

        this.taskService.openDetailModal(config);
      }
    }

    loadMockData() {
      this.tasks.data = [
        { title: 'Design requested for the [project_title] ', active: 1, subtitle: 'AB232', users: [{ firstname: 'Matias', lastname: 'Camiletti' }] },
        { title: 'Item 2', active: 1, subtitle: 'AB232', status: { title: 'Pending', color: 'gray' } },
        { title: 'Item 3', active: 0, subtitle: 'AB232', tags: [{ tag_id: 1, tag: { title: 'Tag 1', color: 'red' } }] },
        { title: 'Item 4', active: 0, subtitle: 'AB232', created_at: '2023-08-25' },
        { title: 'Item 5', active: 1, subtitle: 'AB232' },
      ]
    }
}
