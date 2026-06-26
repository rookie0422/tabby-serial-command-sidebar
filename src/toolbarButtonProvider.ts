import { Injectable } from '@angular/core'
import { ToolbarButtonProvider, ToolbarButton } from 'tabby-core'
import { CommandWorkbenchService } from './quickButtons.service'
import { SIDEBAR_ICON } from './icons'

@Injectable()
export class CommandWorkbenchToolbarButtonProvider extends ToolbarButtonProvider {
    constructor (
        private workbench: CommandWorkbenchService,
    ) {
        super()
    }

    provide (): ToolbarButton[] {
        return [
            {
                icon: SIDEBAR_ICON,
                title: '命令工作台',
                weight: 30,
                click: () => this.workbench.openSidebar(),
            },
        ]
    }
}
